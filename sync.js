// IELTS 6.5 Hub — Modular Two-Way Sync Engine (Local LAN Sync + GitHub Private Gist Cloud Sync)
window.IELTS_SYNC = (function () {
  const SYNC_CFG_KEY = 'ielts65_sync_config_v1';

  const defaultConfig = {
    mode: 'auto', // 'auto' (LAN if available else none) | 'lan' | 'gist' | 'off'
    gistToken: '',
    gistId: '',
    autoPush: true,
    lastSyncAt: 0,
    lastSyncSource: '',
    lastSyncError: ''
  };

  function cleanToken(raw) {
    return String(raw || '').replace(/^bearer\s+/i, '').replace(/\s+/g, '').trim();
  }

  function cleanGistId(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    // Support pasting full Gist URL like https://gist.github.com/user/06215ab9...
    const m = s.match(/([a-f0-9]{20,})/i);
    return m ? m[1] : s.replace(/\s+/g, '');
  }

  async function fetchWithTimeout(url, options = {}, timeoutMs = 15000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      return await fetch(url, Object.assign({}, options, { signal: ctrl.signal }));
    } catch (err) {
      if (err && err.name === 'AbortError') {
        throw new Error('连接超时（15秒），请检查手机网络能否访问 GitHub');
      }
      throw new Error('网络无法连接 GitHub（若手机未开代理，建议先连同一 Wi-Fi 用局域网同步或开启手机代理）');
    } finally {
      clearTimeout(timer);
    }
  }

  function loadConfig() {
    try {
      const raw = localStorage.getItem(SYNC_CFG_KEY);
      if (!raw) return Object.assign({}, defaultConfig);
      return Object.assign({}, defaultConfig, JSON.parse(raw));
    } catch {
      return Object.assign({}, defaultConfig);
    }
  }

  function saveConfig(cfg) {
    localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(cfg));
  }

  // Conflict-free state merger: preserves progress from BOTH PC and Android without overwriting!
  function mergeStates(local, remote) {
    if (!remote || typeof remote !== 'object') return local;
    if (!local || typeof local !== 'object') return remote;

    const localTs = Number(local.updatedAt || 0);
    const remoteTs = Number(remote.updatedAt || 0);
    const newer = remoteTs > localTs ? remote : local;
    const older = remoteTs > localTs ? local : remote;

    // 1. Union completed tasks & mastered IPA (preserve checked items across devices,
    // while respecting newer explicit taskToggles if present)
    const mergedToggles = Object.assign({}, older.taskToggles || {}, local.taskToggles || {});
    for (const [k, v] of Object.entries(remote.taskToggles || {})) {
      if (!mergedToggles[k] || (v && v.ts > (mergedToggles[k].ts || 0))) {
        mergedToggles[k] = v;
      }
    }
    const completedTasks = Object.assign({}, older.completedTasks || {}, newer.completedTasks || {});
    for (const [k, v] of Object.entries(mergedToggles)) {
      if (v && v.done) completedTasks[k] = true;
      else if (v && v.done === false) delete completedTasks[k];
    }

    const masteredIpa = Object.assign({}, older.masteredIpa || {}, newer.masteredIpa || {});
    const resourceStatus = Object.assign({}, older.resourceStatus || {}, newer.resourceStatus || {});

    // 2. Day notes: keep newer non-empty per day
    const dayNotes = Object.assign({}, older.dayNotes || {});
    const dayNotesTs = Object.assign({}, older.dayNotesTs || {});
    for (const [day, text] of Object.entries(newer.dayNotes || {})) {
      const nTs = (newer.dayNotesTs && newer.dayNotesTs[day]) || newer.updatedAt || 0;
      const oTs = dayNotesTs[day] || older.updatedAt || 0;
      if (!dayNotes[day] || nTs >= oTs) {
        dayNotes[day] = text;
        dayNotesTs[day] = nTs;
      }
    }

    // 3. Study minutes by date: take max per date
    const studyMinutesByDate = Object.assign({}, older.studyMinutesByDate || {});
    for (const [date, mins] of Object.entries(newer.studyMinutesByDate || {})) {
      studyMinutesByDate[date] = Math.max(Number(studyMinutesByDate[date] || 0), Number(mins || 0));
    }

    // 4. SRS progress: keep whichever card has newer lastRatedTs or more reps
    const srsProgress = Object.assign({}, older.srsProgress || {});
    for (const [wid, rec] of Object.entries(newer.srsProgress || {})) {
      const prev = srsProgress[wid];
      if (!prev || (rec.lastRatedTs || 0) > (prev.lastRatedTs || 0) || (rec.reps || 0) > (prev.reps || 0)) {
        srsProgress[wid] = rec;
      }
    }

    // 5. Custom words per deck: merge deduplicated by id
    const customWords = {};
    const deckKeys = new Set([
      ...Object.keys(local.customWords || {}),
      ...Object.keys(remote.customWords || {})
    ]);
    for (const dk of deckKeys) {
      const map = new Map();
      for (const w of (older.customWords && older.customWords[dk]) || []) map.set(w.id, w);
      for (const w of (newer.customWords && newer.customWords[dk]) || []) map.set(w.id, w);
      customWords[dk] = Array.from(map.values());
    }

    // 6. Mock history: deduplicate by date+label+overall
    const mockMap = new Map();
    for (const m of older.mockHistory || []) mockMap.set(`${m.date}|${m.label}|${m.overall}`, m);
    for (const m of newer.mockHistory || []) mockMap.set(`${m.date}|${m.label}|${m.overall}`, m);
    const mockHistory = Array.from(mockMap.values());

    // 7. Extensible future feature modules namespace
    const extensions = Object.assign({}, older.extensions || {}, newer.extensions || {});

    return {
      schemaVersion: Math.max(Number(local.schemaVersion || 2), Number(remote.schemaVersion || 2)),
      updatedAt: Math.max(localTs, remoteTs, Date.now()),
      theme: local.theme || newer.theme || 'light',
      accent: local.accent || newer.accent || 'en-GB',
      speechEngine: local.speechEngine || newer.speechEngine || 'auto',
      currentDay: Math.max(Number(local.currentDay || 1), Number(remote.currentDay || 1)),
      selectedPlannerDay: local.selectedPlannerDay || newer.selectedPlannerDay || 1,
      completedTasks,
      taskToggles: mergedToggles,
      dayNotes,
      dayNotesTs,
      masteredIpa,
      resourceStatus,
      srsProgress,
      customWords,
      studyMinutesByDate,
      mockHistory,
      extensions
    };
  }

  // Detect whether current page is served by local server.py
  async function pingLanServer() {
    if (location.protocol === 'file:') return null;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 2500);
      const res = await fetch('./api/ping', { cache: 'no-store', signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) return null;
      const data = await res.json();
      return data && data.ok ? data : null;
    } catch {
      return null;
    }
  }

  // LAN Sync (pull -> merge -> push)
  async function syncWithLan(localState) {
    const res = await fetch('./api/sync', { cache: 'no-store' });
    if (!res.ok) throw new Error('无法连接局域网同步接口');
    const payload = await res.json();
    const remoteState = payload && !payload.empty ? payload.state : null;
    const merged = remoteState ? mergeStates(localState, remoteState) : Object.assign({}, localState, { updatedAt: Date.now() });

    const pushRes = await fetch('./api/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state: merged })
    });
    if (!pushRes.ok) throw new Error('推送到局域网同步文件失败');
    return { merged, source: '局域网 Wi-Fi 同步' };
  }

  // GitHub Private Gist Sync (pull -> merge -> push)
  async function syncWithGist(localState, cfg) {
    const token = cleanToken(cfg.gistToken);
    if (!token) throw new Error('请先填写 GitHub Token（需勾选 gist 权限）');

    const headers = {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github+json',
      'Content-Type': 'application/json'
    };

    const filename = 'ielts65-sync-state.json';
    let gistId = cleanGistId(cfg.gistId);
    let remoteState = null;

    if (gistId !== (cfg.gistId || '').trim() || token !== (cfg.gistToken || '').trim()) {
      cfg.gistId = gistId;
      cfg.gistToken = token;
      saveConfig(cfg);
    }

    if (gistId) {
      const getRes = await fetchWithTimeout(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
        headers,
        cache: 'no-store'
      });
      if (!getRes.ok) {
        if (getRes.status === 401) throw new Error('Token 无效或已过期 (HTTP 401)，请重新生成勾选 gist 权限的 Token');
        if (getRes.status === 403) throw new Error('Token 缺少 gist 权限或触发限流 (HTTP 403)');
        if (getRes.status === 404) throw new Error('找不到该 Gist ID (HTTP 404)，请核对 ID 或检查 Token 是否属于同一账号');
        throw new Error(`拉取云端 Gist 失败 (HTTP ${getRes.status})`);
      }
      const gistData = await getRes.json();
      const fileObj = gistData.files && gistData.files[filename];
      if (fileObj && fileObj.content) {
        try {
          remoteState = JSON.parse(fileObj.content.replace(/^\uFEFF/, ''));
        } catch {
          remoteState = null;
        }
      }
    }

    const merged = remoteState ? mergeStates(localState, remoteState) : Object.assign({}, localState, { updatedAt: Date.now() });
    const body = JSON.stringify({
      description: 'IELTS 6.5 Scientific Study Hub — Private Progress Sync',
      public: false,
      files: {
        [filename]: { content: JSON.stringify(merged, null, 2) }
      }
    });

    if (gistId) {
      const patchRes = await fetchWithTimeout(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
        method: 'PATCH',
        headers,
        body
      });
      if (!patchRes.ok) throw new Error(`上传云端 Gist 失败 (HTTP ${patchRes.status})`);
    } else {
      const createRes = await fetchWithTimeout('https://api.github.com/gists', {
        method: 'POST',
        headers,
        body
      });
      if (!createRes.ok) throw new Error(`自动创建私有 Gist 失败 (HTTP ${createRes.status})，请检查 Token 权限`);
      const created = await createRes.json();
      gistId = created.id;
      cfg.gistId = gistId;
      saveConfig(cfg);
    }

    return { merged, gistId, source: 'GitHub 私有云同步' };
  }

  return {
    loadConfig,
    saveConfig,
    cleanToken,
    cleanGistId,
    mergeStates,
    pingLanServer,
    syncWithLan,
    syncWithGist
  };
})();
