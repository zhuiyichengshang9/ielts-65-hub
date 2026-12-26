(function () {
  const DATA = window.IELTS_DATA;
  const SYNC = window.IELTS_SYNC;
  const STORAGE_KEY = 'ielts65_hub_state_v1';

  const defaultState = {
    schemaVersion: 2,
    updatedAt: 0,
    theme: 'light',
    accent: 'en-GB',
    speechEngine: 'auto', // 'auto' | 'dict' | 'tts'
    currentDay: 1,
    selectedPlannerDay: 1,
    completedTasks: {}, // taskId: true
    taskToggles: {},    // taskId: { done: bool, ts: number }
    dayNotes: {},       // dayNum: string
    dayNotesTs: {},     // dayNum: number
    masteredIpa: {},    // sym: true
    resourceStatus: {}, // resId: 'saved' | 'done'
    srsProgress: {},    // wordId: { intervalDays, nextDueTs, reps, lastRatedTs }
    customWords: {},    // deckId: [wordObj]
    studyMinutesByDate: {}, // YYYY-MM-DD: number
    mockHistory: [],    // { label, date, l, r, w, s, overall }
    extensions: {}      // Reserved namespace for future feature modules (auto-synced!)
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const loaded = Object.assign(cloneDefault(), JSON.parse(raw));
      // Migrate legacy customWords deck keys cleanly to 5-stage deck IDs
      const legacyMap = {
        'deck-a1': 'deck-stage1',
        'deck-b1': 'deck-stage2',
        'deck-awl': 'deck-stage3',
        'deck-paraphrase': 'deck-stage4'
      };
      if (loaded.customWords) {
        for (const [oldKey, newKey] of Object.entries(legacyMap)) {
          if (Array.isArray(loaded.customWords[oldKey]) && loaded.customWords[oldKey].length) {
            const existing = loaded.customWords[newKey] || [];
            const seen = new Set(existing.map(w => w.id));
            loaded.customWords[newKey] = existing.concat(loaded.customWords[oldKey].filter(w => !seen.has(w.id)));
            delete loaded.customWords[oldKey];
          }
        }
      }
      return loaded;
    } catch {
      return cloneDefault();
    }
  }

  let state = loadState();
  let syncConfig = SYNC ? SYNC.loadConfig() : { mode: 'off' };
  let lanServerInfo = null;
  let autoSyncTimer = null;
  let isSyncing = false;
  let activeViewName = 'dashboard';

  function saveState(triggerAutoSync = true) {
    state.updatedAt = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (triggerAutoSync && SYNC && syncConfig.autoPush) {
      scheduleAutoSync();
    }
  }

  function scheduleAutoSync() {
    const canLan = (syncConfig.mode === 'auto' || syncConfig.mode === 'lan') && !!lanServerInfo;
    const canGist = syncConfig.mode === 'gist' && !!syncConfig.gistToken;
    if (!canLan && !canGist) return;
    clearTimeout(autoSyncTimer);
    autoSyncTimer = setTimeout(() => {
      runTwoWaySync(true);
    }, 1500);
  }

  function updateSyncPill(status, label) {
    const pill = document.getElementById('syncQuickBtn');
    const icon = document.getElementById('syncQuickIcon');
    const text = document.getElementById('syncQuickLabel');
    if (!pill) return;
    pill.classList.remove('synced', 'syncing');
    if (status === 'synced') {
      pill.classList.add('synced');
      icon.textContent = '✅';
    } else if (status === 'syncing') {
      pill.classList.add('syncing');
      icon.textContent = '🔄';
    } else if (status === 'error') {
      icon.textContent = '⚠️';
    } else {
      icon.textContent = '☁️';
    }
    text.textContent = label;
  }

  async function runTwoWaySync(silent = false) {
    if (!SYNC || isSyncing) return;
    const mode = syncConfig.mode;
    if (mode === 'off') {
      if (!silent) showToast('同步已关闭，请在「同步/工具」中选择同步方式');
      return;
    }

    const useGist = mode === 'gist';
    const useLan = (mode === 'auto' || mode === 'lan') && !!lanServerInfo;

    if (!useGist && !useLan) {
      if (!silent) {
        showToast('未检测到局域网同步服务，可先配置 GitHub 私有云同步');
        switchView('tools');
      }
      return;
    }

    isSyncing = true;
    updateSyncPill('syncing', '同步中...');
    try {
      const result = useGist
        ? await SYNC.syncWithGist(state, syncConfig)
        : await SYNC.syncWithLan(state);

      state = Object.assign(cloneDefault(), result.merged);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

      syncConfig = SYNC.loadConfig();
      syncConfig.lastSyncAt = Date.now();
      syncConfig.lastSyncSource = result.source;
      syncConfig.lastSyncError = '';
      SYNC.saveConfig(syncConfig);

      applyTheme();
      applyAccent();
      renderActiveView();
      updateSyncPill('synced', '已同步');
      if (!silent) showToast(`✅ ${result.source}成功！`);
    } catch (err) {
      const msg = (err && err.message) ? err.message : String(err);
      syncConfig = SYNC.loadConfig();
      syncConfig.lastSyncError = msg;
      SYNC.saveConfig(syncConfig);
      updateSyncPill('error', '同步异常');
      if (!silent) showToast(`同步失败：${msg}`);
    } finally {
      isSyncing = false;
      if (activeViewName === 'tools') renderSyncCenter();
    }
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  // Single reusable audio elements for Android / iOS autoplay reliability
  const ipaPlayer = new Audio();
  const wordAudioPlayer = new Audio();
  let ipaSequenceTimer = null;

  function playDictionaryWordAudio(text, accent, slow) {
    const type = accent === 'en-US' ? 2 : 1;
    const url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&type=${type}`;
    wordAudioPlayer.pause();
    wordAudioPlayer.src = url;
    wordAudioPlayer.playbackRate = slow ? 0.78 : 1.0;
    return wordAudioPlayer.play();
  }

  function speakViaTts(text, accent, slow) {
    if (!('speechSynthesis' in window)) {
      showToast('当前浏览器不支持离线语音合成，建议联网切换“词典真人音”');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = accent;
    utter.rate = slow ? 0.72 : 0.96;
    const voices = window.speechSynthesis.getVoices();
    const matched = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(accent.toLowerCase()));
    if (matched) utter.voice = matched;
    window.speechSynthesis.speak(utter);
  }

  // Smart word/sentence speech engine (fixes Chinese Android ROMs lacking English TTS voices!)
  function speakText(text, slow = false, forceAccent = null) {
    const clean = text.split('↔')[0].trim();
    const accent = forceAccent || state.accent;
    const engine = state.speechEngine || 'auto';

    if (engine === 'dict') {
      playDictionaryWordAudio(clean, accent, slow).catch(() => speakViaTts(clean, accent, slow));
      return;
    }

    if (engine === 'tts') {
      speakViaTts(clean, accent, slow);
      return;
    }

    // Auto mode: check if browser actually has an English TTS voice; if not & online, use crisp dictionary audio!
    const voices = ('speechSynthesis' in window) ? window.speechSynthesis.getVoices() : [];
    const hasEnglishVoice = voices.some(v => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (!hasEnglishVoice && navigator.onLine) {
      playDictionaryWordAudio(clean, accent, slow).catch(() => speakViaTts(clean, accent, slow));
    } else if (hasEnglishVoice) {
      speakViaTts(clean, accent, slow);
    } else {
      playDictionaryWordAudio(clean, accent, slow).catch(() => {
        showToast('未检测到手机英文语音包，请联网使用词典发音或在手机设置下载英文 TTS');
      });
    }
  }

  // Real isolated IPA phoneme audio player (single reusable element for Android/iOS)
  function stopIpaPlayback() {
    if (ipaSequenceTimer) {
      clearTimeout(ipaSequenceTimer);
      ipaSequenceTimer = null;
    }
    ipaPlayer.onended = null;
    ipaPlayer.pause();
    try { ipaPlayer.currentTime = 0; } catch {}
  }

  function playIpaAudioFile(src, slow = false, onEnded = null) {
    stopIpaPlayback();
    ipaPlayer.src = src;
    ipaPlayer.playbackRate = slow ? 0.72 : 1.0;
    ipaPlayer.onended = onEnded || null;
    ipaPlayer.play().catch(() => {
      showToast('本地音标音频播放失败，请确认音频已缓存或网络正常');
    });
  }

  function playPhoneme(item, accentOverride = null, slowOverride = null) {
    const slow = slowOverride !== null ? slowOverride : document.getElementById('slowSpeechToggle').checked;
    const accent = accentOverride || state.accent;
    const src = accent === 'en-US' ? item.usAudio : item.ukAudio;
    playIpaAudioFile(src, slow);
  }

  function playPhonemeCompare(item) {
    const slow = document.getElementById('slowSpeechToggle').checked;
    showToast(`对比播放：🇬🇧 英音 /${item.sym}/ → 🇺🇸 美音 /${item.usSym || item.sym}/`);
    playIpaAudioFile(item.ukAudio, slow, () => {
      ipaSequenceTimer = setTimeout(() => {
        playIpaAudioFile(item.usAudio, slow);
      }, 450);
    });
  }

  function playPhonemeRepeat(item, accent, times = 3) {
    const slow = document.getElementById('slowSpeechToggle').checked;
    const src = accent === 'en-US' ? item.usAudio : item.ukAudio;
    let count = 0;
    showToast(`开始 ${accent === 'en-US' ? '🇺🇸 美音' : '🇬🇧 英音'} 纯音标 3 遍跟读...`);
    function step() {
      if (count >= times) return;
      count++;
      playIpaAudioFile(src, slow, () => {
        if (count < times) {
          ipaSequenceTimer = setTimeout(step, 900);
        }
      });
    }
    step();
  }

  // Theme & Accent
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = document.getElementById('themeToggle');
    btn.textContent = state.theme === 'dark' ? '☀️ 切换浅色模式' : '🌙 切换深色模式';
  }

  function applyAccent() {
    document.getElementById('accentGB').classList.toggle('active', state.accent === 'en-GB');
    document.getElementById('accentUS').classList.toggle('active', state.accent === 'en-US');
  }

  // Navigation
  const viewTitles = {
    dashboard: ['学习总览', 'A0 零基础（音标起步）→ IELTS 6.5（L7.0 · R7.0 · W6.0 · S6.0）'],
    planner: ['252 天每日科学计划表', '5 大阶段 · 36 周 · 每天细分到音标/单词/语法/听读写说'],
    resources: ['全套权威备考资料库', '精选官方免费课程、剑雅真题与口碑经典教材，附实操用法'],
    ipa: ['44 国际音标互动实验室', '英/美双音朗读 · 口型指导 · 避坑指南 · 掌握度追踪'],
    vocab: ['SRS 科学背词工作台', '艾宾浩斯间隔重复 + 主动提取测试 · 支持自定义生词'],
    tools: ['6.5 分算分器与科学方法论', '官方 0.25 进位算分 · 模考曲线记录 · 二语习得核心原理']
  };

  const customViewRenderers = {};

  function renderActiveView() {
    if (activeViewName === 'dashboard') renderDashboard();
    else if (activeViewName === 'planner') renderPlanner();
    else if (activeViewName === 'resources') renderResources();
    else if (activeViewName === 'ipa') renderIpa();
    else if (activeViewName === 'vocab') renderVocab();
    else if (activeViewName === 'tools') renderTools();
    else if (customViewRenderers[activeViewName]) customViewRenderers[activeViewName]();
  }

  function switchView(viewName) {
    activeViewName = viewName;
    closeIpaSheet();
    document.querySelectorAll('.nav-item, .mnav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    document.querySelectorAll('.view').forEach(sec => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });
    const [t, sub] = viewTitles[viewName] || ['IELTS 6.5', ''];
    document.getElementById('pageTitle').textContent = t;
    document.getElementById('pageSubtitle').textContent = sub;
    renderActiveView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Helpers for Vocabulary
  function getAllWordsInDeck(deckId) {
    const base = DATA.starterDecks.find(d => d.id === deckId);
    const custom = state.customWords[deckId] || [];
    return [...(base ? base.words : []), ...custom];
  }

  function getAllWords() {
    return DATA.starterDecks.flatMap(d => getAllWordsInDeck(d.id));
  }

  function isWordDue(wordId) {
    const rec = state.srsProgress[wordId];
    if (!rec) return true;
    return Date.now() >= rec.nextDueTs;
  }

  function isWordMastered(wordId) {
    const rec = state.srsProgress[wordId];
    return rec && rec.intervalDays >= 3;
  }

  // Helpers for Tasks
  function renderTaskListHtml(dayObj) {
    return dayObj.tasks.map(t => {
      const checked = !!state.completedTasks[t.id];
      return `
        <label class="task-item ${checked ? 'done' : ''}" data-task-id="${t.id}">
          <input type="checkbox" class="task-checkbox" ${checked ? 'checked' : ''} data-task-id="${t.id}" />
          <div class="task-body">
            <div class="task-top">
              <span class="tag">${t.cat}</span>
              <span class="task-time">${t.time}</span>
              <span class="task-title">${t.title}</span>
            </div>
            <div class="task-detail">${t.detail}</div>
          </div>
        </label>
      `;
    }).join('');
  }

  function bindTaskCheckboxes(container, onToggle) {
    container.querySelectorAll('.task-checkbox').forEach(cb => {
      cb.addEventListener('change', (e) => {
        const id = e.target.dataset.taskId;
        if (!state.taskToggles) state.taskToggles = {};
        if (e.target.checked) {
          state.completedTasks[id] = true;
          state.taskToggles[id] = { done: true, ts: Date.now() };
        } else {
          delete state.completedTasks[id];
          state.taskToggles[id] = { done: false, ts: Date.now() };
        }
        saveState();
        onToggle();
      });
    });
  }

  // ================= VIEW 1: DASHBOARD =================
  function renderDashboard() {
    const totalTasks = DATA.dailyPlan.reduce((sum, d) => sum + d.tasks.length, 0);
    const doneTasks = Object.keys(state.completedTasks).length;
    const pct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

    document.getElementById('currentDayBadge').textContent = `当前进度：Day ${state.currentDay} / 252`;
    document.getElementById('statOverallPct').textContent = pct;
    document.getElementById('statDoneTasks').textContent = doneTasks;
    document.getElementById('statTotalTasks').textContent = totalTasks;
    document.getElementById('statOverallBar').style.width = `${pct}%`;

    const ipaDone = Object.keys(state.masteredIpa).length;
    document.getElementById('statIpaCount').textContent = ipaDone;
    document.getElementById('statIpaBar').style.width = `${Math.round((ipaDone / 44) * 100)}%`;

    const allWords = getAllWords();
    const vocabMastered = allWords.filter(w => isWordMastered(w.id)).length;
    const vocabDue = allWords.filter(w => isWordDue(w.id)).length;
    document.getElementById('statVocabMastered').textContent = vocabMastered;
    document.getElementById('statVocabDue').textContent = vocabDue;
    document.getElementById('statVocabTotal').textContent = allWords.length;
    document.getElementById('statVocabBar').style.width = `${allWords.length ? Math.round((vocabMastered / allWords.length) * 100) : 0}%`;

    const totalMinutes = Object.values(state.studyMinutesByDate).reduce((a, b) => a + b, 0);
    const totalHours = (totalMinutes / 60).toFixed(1);
    document.getElementById('statTotalHours').textContent = totalHours;
    document.getElementById('statHoursBar').style.width = `${Math.min(100, Math.round((totalMinutes / (800 * 60)) * 100))}%`;
    document.getElementById('todayMinutesSidebar').textContent = state.studyMinutesByDate[todayStr()] || 0;

    // Today's mission
    const dayObj = DATA.dailyPlan[state.currentDay - 1] || DATA.dailyPlan[0];
    document.getElementById('dashStageTag').textContent = `${dayObj.stageCode} · 第 ${dayObj.week} 周 · ${dayObj.weekdayName}`;
    document.getElementById('dashTodayTitle').textContent = `Day ${dayObj.day}：${dayObj.dayTheme}`;
    document.getElementById('dashWordQuota').textContent = `📌 今日单词科学配额：${dayObj.wordQuota}`;
    const listEl = document.getElementById('dashTaskList');
    listEl.innerHTML = renderTaskListHtml(dayObj);
    bindTaskCheckboxes(listEl, renderDashboard);

    // 5-Stage Roadmap
    const roadEl = document.getElementById('dashRoadmap');
    roadEl.innerHTML = DATA.stages.map(s => {
      const stageDays = DATA.dailyPlan.filter(d => d.stage === s.id);
      const stTotal = stageDays.reduce((a, d) => a + d.tasks.length, 0);
      const stDone = stageDays.reduce((a, d) => a + d.tasks.filter(t => state.completedTasks[t.id]).length, 0);
      const stPct = stTotal ? Math.round((stDone / stTotal) * 100) : 0;
      return `
        <div class="roadmap-item" data-jump-stage="${s.id}">
          <div class="roadmap-top">
            <span class="roadmap-title" style="color:${s.color}">${s.code} · ${s.name}</span>
            <span class="tag">${s.cefr} · ${stPct}%</span>
          </div>
          <div class="roadmap-meta">第 ${s.weeks[0]}–${s.weeks[1]} 周（Day ${s.days[0]}–${s.days[1]}）｜${s.dailyHours}｜${s.newWordsPerDay}｜目标词汇 ${s.targetVocab}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${stPct}%; background:${s.color}"></div></div>
        </div>
      `;
    }).join('');

    roadEl.querySelectorAll('.roadmap-item').forEach(item => {
      item.addEventListener('click', () => {
        const sid = Number(item.dataset.jumpStage);
        const stg = DATA.stages.find(x => x.id === sid);
        state.selectedPlannerDay = stg.days[0];
        saveState();
        switchView('planner');
      });
    });
  }

  // ================= VIEW 2: 252-DAY PLANNER =================
  function renderPlanner() {
    const selDay = DATA.dailyPlan[state.selectedPlannerDay - 1] || DATA.dailyPlan[0];
    const selStage = DATA.stages.find(s => s.id === selDay.stage);
    const selWeekSyl = DATA.weekSyllabus[selDay.week - 1];

    // Stage Tabs
    const tabsEl = document.getElementById('plannerStageTabs');
    tabsEl.innerHTML = DATA.stages.map(s => `
      <button class="stage-tab ${s.id === selDay.stage ? 'active' : ''}" data-stage-id="${s.id}">
        ${s.code}：${s.name}（W${s.weeks[0]}–${s.weeks[1]}）
      </button>
    `).join('');
    tabsEl.querySelectorAll('.stage-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        const sid = Number(btn.dataset.stageId);
        const stg = DATA.stages.find(x => x.id === sid);
        state.selectedPlannerDay = stg.days[0];
        saveState();
        renderPlanner();
      });
    });

    // Week Select (filtered to selected stage)
    const weekSelect = document.getElementById('weekSelect');
    const stageWeeks = DATA.weekSyllabus.filter(w => w.stage === selDay.stage);
    weekSelect.innerHTML = stageWeeks.map(w => `
      <option value="${w.week}" ${w.week === selDay.week ? 'selected' : ''}>
        第 ${w.week} 周：${w.title}
      </option>
    `).join('');

    // Day Pills (7 days of selected week)
    const weekDays = DATA.dailyPlan.filter(d => d.week === selDay.week);
    const pillsEl = document.getElementById('dayPills');
    pillsEl.innerHTML = weekDays.map(d => {
      const allDone = d.tasks.every(t => state.completedTasks[t.id]);
      return `
        <button class="day-pill ${d.day === selDay.day ? 'active' : ''} ${allDone ? 'completed' : ''}" data-day="${d.day}">
          ${d.weekdayName} (D${d.day})
        </button>
      `;
    }).join('');
    pillsEl.querySelectorAll('.day-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedPlannerDay = Number(btn.dataset.day);
        saveState();
        renderPlanner();
      });
    });

    // Week Summary Card
    document.getElementById('weekSummaryCard').innerHTML = `
      <div class="card-header" style="margin-bottom:4px;">
        <div>
          <span class="tag tag-primary">${selStage.code} · ${selStage.cefr} · 目标 ${selStage.ieltsBand}</span>
          <h2 style="margin-top:4px;">第 ${selWeekSyl.week} 周教学大纲：${selWeekSyl.title}</h2>
        </div>
        <span class="muted">建议投入：${selStage.dailyHours}｜${selStage.newWordsPerDay}</span>
      </div>
      <div class="week-summary-grid">
        <div class="ws-box"><strong>🎯 本周核心焦点</strong>${selWeekSyl.focus}</div>
        <div class="ws-box"><strong>📐 语法与结构</strong>${selWeekSyl.grammar}</div>
        <div class="ws-box"><strong>🔤 词汇范围</strong>${selWeekSyl.vocab}</div>
        <div class="ws-box"><strong>🎧 听力任务</strong>${selWeekSyl.listening}</div>
        <div class="ws-box"><strong>📖 阅读任务</strong>${selWeekSyl.reading}</div>
        <div class="ws-box"><strong>🗣️ 写作/口语输出</strong>${selWeekSyl.output}</div>
      </div>
    `;

    // Day Detail Card
    document.getElementById('plannerDayTag').textContent = `Day ${selDay.day} / 252`;
    document.getElementById('plannerWeekdayTag').textContent = `第 ${selDay.week} 周 · ${selDay.weekdayName}`;
    document.getElementById('plannerDayHeading').textContent = selDay.dayTheme;
    document.getElementById('plannerWordQuota').textContent = `📌 今日单词科学配额：${selDay.wordQuota}`;

    const taskListEl = document.getElementById('plannerTaskList');
    taskListEl.innerHTML = renderTaskListHtml(selDay);
    bindTaskCheckboxes(taskListEl, () => {
      renderPlanner();
    });

    // Day Note
    const noteEl = document.getElementById('dayNoteInput');
    noteEl.value = state.dayNotes[selDay.day] || '';
    document.getElementById('noteStatus').textContent = `Day ${selDay.day} 笔记已自动同步`;

    // Stage Milestones
    document.getElementById('plannerMilestones').innerHTML = selStage.milestones.map(m => `<li>${m}</li>`).join('');
  }

  // ================= VIEW 3: RESOURCES HUB =================
  let currentResCat = 'all';
  function renderResources() {
    const stageVal = document.getElementById('resStageFilter').value;
    const query = document.getElementById('resSearchInput').value.trim().toLowerCase();

    const filtered = DATA.resources.filter(r => {
      if (currentResCat !== 'all' && r.category !== currentResCat) return false;
      if (stageVal !== 'all' && !r.stages.includes(Number(stageVal))) return false;
      if (query) {
        const hay = `${r.title} ${r.desc} ${r.howToUse} ${r.authority}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const grid = document.getElementById('resourceGrid');
    if (!filtered.length) {
      grid.innerHTML = `<div class="card"><p class="muted">没有找到匹配的备考资料，试试切换筛选条件。</p></div>`;
      return;
    }

    grid.innerHTML = filtered.map(r => {
      const status = state.resourceStatus[r.id] || '';
      const stageBadges = r.stages.map(s => `<span class="tag">Stage ${s}</span>`).join('');
      return `
        <div class="res-card">
          <div class="res-top">
            <span class="tag tag-primary">${r.categoryLabel}</span>
            <div class="row-gap">
              <span class="tag">${r.authority}</span>
              <span class="tag">${r.price}</span>
            </div>
          </div>
          <div class="res-title">${r.title}</div>
          <div class="res-desc">${r.desc}</div>
          <div class="res-howto"><strong>💡 怎么用最有效：</strong>${r.howToUse}</div>
          <div class="row-gap">${stageBadges}</div>
          <div class="res-actions">
            <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">打开官方资料 ↗</a>
            <button class="btn btn-ghost btn-sm res-toggle-btn" data-res-id="${r.id}">
              ${status === 'done' ? '✅ 已学/常用' : '☆ 标记常用'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.res-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.resId;
        if (state.resourceStatus[id] === 'done') delete state.resourceStatus[id];
        else state.resourceStatus[id] = 'done';
        saveState();
        renderResources();
      });
    });
  }

  // ================= VIEW 4: 44 IPA LAB =================
  let selectedIpaSym = DATA.ipaChart[0].sym;
  let ipaFilter = 'all';

  function openIpaSheet() {
    if (window.innerWidth <= 768) {
      document.getElementById('ipaDetailCard').classList.add('sheet-open');
      document.getElementById('ipaSheetBackdrop').classList.add('open');
    }
  }

  function closeIpaSheet() {
    const card = document.getElementById('ipaDetailCard');
    const bg = document.getElementById('ipaSheetBackdrop');
    if (card) card.classList.remove('sheet-open');
    if (bg) bg.classList.remove('open');
  }

  function renderIpa() {
    const masteredCount = Object.keys(state.masteredIpa).length;
    document.getElementById('ipaMasteredText').textContent = `${masteredCount} / 44`;

    const filtered = DATA.ipaChart.filter(item => {
      if (ipaFilter === 'vowel') return item.group.includes('元音');
      if (ipaFilter === 'consonant') return item.group.includes('辅音');
      if (ipaFilter === 'unmastered') return !state.masteredIpa[item.sym];
      return true;
    });

    const grid = document.getElementById('ipaGrid');
    grid.innerHTML = filtered.map(item => {
      const mastered = !!state.masteredIpa[item.sym];
      const sel = item.sym === selectedIpaSym;
      const diffUs = item.usSym && item.usSym !== item.sym;
      return `
        <div class="ipa-tile ${sel ? 'selected' : ''} ${mastered ? 'mastered' : ''}" data-sym="${item.sym}">
          <div class="ipa-symbol">/${item.sym}/</div>
          ${diffUs ? `<div class="ipa-us-mini">美 /${item.usSym}/</div>` : `<div class="ipa-example-mini">${item.name}</div>`}
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.ipa-tile').forEach(tile => {
      tile.addEventListener('click', () => {
        selectedIpaSym = tile.dataset.sym;
        const found = DATA.ipaChart.find(x => x.sym === selectedIpaSym);
        if (found) playPhoneme(found);
        renderIpa();
        openIpaSheet();
      });
    });

    const current = DATA.ipaChart.find(x => x.sym === selectedIpaSym) || DATA.ipaChart[0];
    const isMastered = !!state.masteredIpa[current.sym];
    const usLabel = current.usSym || current.sym;
    const detail = document.getElementById('ipaDetailCard');
    detail.innerHTML = `
      <div class="card-header">
        <div>
          <span class="tag tag-primary">${current.group}</span>
          <div class="ipa-sym-pair">
            <span class="ipa-big-sym">/${current.sym}/</span>
            ${usLabel !== current.sym ? `<span class="ipa-us-badge">美 /${usLabel}/</span>` : ''}
          </div>
          <div class="muted">${current.name}</div>
        </div>
        <div class="row-gap">
          <button class="btn ${isMastered ? 'btn-success' : 'btn-ghost'} btn-sm" id="ipaToggleMaster">
            ${isMastered ? '✅ 已掌握' : '标记已掌握'}
          </button>
          <button class="btn btn-ghost btn-sm ipa-sheet-close" id="ipaSheetCloseBtn" aria-label="关闭">✕</button>
        </div>
      </div>

      <div class="phoneme-player-box">
        <div class="phoneme-player-title">🎧 音标本身独立读音（真人纯音素录音 · 离线可用）</div>
        <div class="phoneme-btn-grid">
          <button class="btn btn-primary" id="ipaPlayUk">🇬🇧 英音 /${current.sym}/</button>
          <button class="btn btn-primary btn-us" id="ipaPlayUs">🇺🇸 美音 /${usLabel}/</button>
        </div>
        <div class="row-gap" style="margin-top:8px;">
          <button class="btn btn-ghost btn-sm" id="ipaPlayCompare">🔄 英美对比连播</button>
          <button class="btn btn-ghost btn-sm" id="ipaRepeatUk">🔁 英音3遍跟读</button>
          <button class="btn btn-ghost btn-sm" id="ipaRepeatUs">🔁 美音3遍跟读</button>
        </div>
        <div class="accent-diff-note"><strong>英美差异：</strong>${current.accentNote}</div>
      </div>

      <h3>👄 发音口型与舌位要领</h3>
      <p style="font-size:13.5px; margin-bottom:12px;">${current.tip}</p>

      <h3>📖 例词巩固（点击听当前口音，也可点英/美对比）</h3>
      <div class="ipa-word-chips">
        ${current.words.map(w => {
          const pureWord = w.split(' ')[0];
          return `
            <div class="ipa-word-pill">
              <button class="ipa-word-chip" data-speak="${pureWord}">🔊 ${w}</button>
              <button class="mini-acc-btn" data-speak="${pureWord}" data-acc="en-GB" title="英音朗读例词">英</button>
              <button class="mini-acc-btn" data-speak="${pureWord}" data-acc="en-US" title="美音朗读例词">美</button>
            </div>
          `;
        }).join('')}
      </div>

      <div class="ipa-pitfall">
        <strong>⚠️ 中国学习者避坑提示：</strong>${current.pitfall}
      </div>
    `;

    document.getElementById('ipaPlayUk').addEventListener('click', () => playPhoneme(current, 'en-GB'));
    document.getElementById('ipaPlayUs').addEventListener('click', () => playPhoneme(current, 'en-US'));
    document.getElementById('ipaPlayCompare').addEventListener('click', () => playPhonemeCompare(current));
    document.getElementById('ipaRepeatUk').addEventListener('click', () => playPhonemeRepeat(current, 'en-GB', 3));
    document.getElementById('ipaRepeatUs').addEventListener('click', () => playPhonemeRepeat(current, 'en-US', 3));

    detail.querySelectorAll('.ipa-word-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const slow = document.getElementById('slowSpeechToggle').checked;
        speakText(chip.dataset.speak, slow);
      });
    });
    detail.querySelectorAll('.mini-acc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const slow = document.getElementById('slowSpeechToggle').checked;
        speakText(btn.dataset.speak, slow, btn.dataset.acc);
      });
    });
    document.getElementById('ipaToggleMaster').addEventListener('click', () => {
      if (state.masteredIpa[current.sym]) delete state.masteredIpa[current.sym];
      else state.masteredIpa[current.sym] = true;
      saveState();
      renderIpa();
      showToast(state.masteredIpa[current.sym] ? `已掌握 /${current.sym}/！` : `已取消 /${current.sym}/ 掌握标记`);
    });
    const closeBtn = document.getElementById('ipaSheetCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeIpaSheet);
  }

  // ================= VIEW 5: SRS VOCABULARY =================
  const UNIT_SIZE = 50;
  let currentDeckId = DATA.starterDecks[0].id;
  let currentUnitIdx = 1; // 1-based Unit index, or 0 for 'all'
  let wordListLimit = 60;
  let activeCard = null;
  let pinnedCardId = null;

  function getDeckUnits(words) {
    const totalUnits = Math.max(1, Math.ceil(words.length / UNIT_SIZE));
    const units = [];
    for (let u = 1; u <= totalUnits; u++) {
      const start = (u - 1) * UNIT_SIZE;
      const slice = words.slice(start, start + UNIT_SIZE);
      units.push({ index: u, start: start + 1, end: start + slice.length, words: slice });
    }
    return units;
  }

  function pickDefaultUnitForDeck(words) {
    const units = getDeckUnits(words);
    const firstActive = units.find(u => u.words.some(w => isWordDue(w.id)));
    return firstActive ? firstActive.index : 1;
  }

  function countNewWordsLearnedToday() {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const ts0 = startOfDay.getTime();
    let cnt = 0;
    for (const rec of Object.values(state.srsProgress || {})) {
      if (rec && rec.firstLearnedTs && rec.firstLearnedTs >= ts0) cnt++;
    }
    return cnt;
  }

  function renderVocab() {
    if (!DATA.starterDecks.some(d => d.id === currentDeckId)) {
      currentDeckId = DATA.starterDecks[0].id;
    }

    // 5-Stage Quick Switcher Pills
    const stageTabsEl = document.getElementById('vocabStageTabs');
    if (stageTabsEl) {
      stageTabsEl.innerHTML = DATA.starterDecks.map(d => {
        const words = getAllWordsInDeck(d.id);
        const mastered = words.filter(w => isWordMastered(w.id)).length;
        return `
          <button class="stage-tab ${d.id === currentDeckId ? 'active' : ''}" data-deck-id="${d.id}">
            Stage ${d.stage || ''}（${mastered}/${words.length}）
          </button>
        `;
      }).join('');
      stageTabsEl.querySelectorAll('.stage-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          currentDeckId = btn.dataset.deckId;
          currentUnitIdx = pickDefaultUnitForDeck(getAllWordsInDeck(currentDeckId));
          wordListLimit = 60;
          pinnedCardId = null;
          renderVocab();
        });
      });
    }

    const deckSelect = document.getElementById('deckSelect');
    deckSelect.innerHTML = DATA.starterDecks.map(d => {
      const words = getAllWordsInDeck(d.id);
      const mastered = words.filter(w => isWordMastered(w.id)).length;
      return `<option value="${d.id}" ${d.id === currentDeckId ? 'selected' : ''}>${d.name}（已掌握 ${mastered}/${words.length}）</option>`;
    }).join('');

    const deckObj = DATA.starterDecks.find(d => d.id === currentDeckId);
    const allStageWords = getAllWordsInDeck(currentDeckId);
    const units = getDeckUnits(allStageWords);
    if (currentUnitIdx > units.length) currentUnitIdx = 1;

    // Populate Unit Selector (50 words per Unit for crisp mobile performance!)
    const unitSelect = document.getElementById('unitSelect');
    if (unitSelect) {
      unitSelect.innerHTML =
        units.map(u => {
          const uMastered = u.words.filter(w => isWordMastered(w.id)).length;
          return `<option value="${u.index}" ${currentUnitIdx === u.index ? 'selected' : ''}>Unit ${u.index}（第 ${u.start}–${u.end} 词 · 掌握 ${uMastered}/${u.words.length}）</option>`;
        }).join('') +
        `<option value="0" ${currentUnitIdx === 0 ? 'selected' : ''}>全部本阶段（共 ${allStageWords.length} 词）</option>`;
    }

    const activeScopeWords = currentUnitIdx === 0
      ? allStageWords
      : (units[currentUnitIdx - 1] ? units[currentUnitIdx - 1].words : allStageWords);

    const dueWords = activeScopeWords
      .filter(w => isWordDue(w.id))
      .sort((a, b) => {
        // Prioritize previously started/review words before brand-new words
        const ra = state.srsProgress[a.id];
        const rb = state.srsProgress[b.id];
        const aStarted = ra ? 1 : 0;
        const bStarted = rb ? 1 : 0;
        if (aStarted !== bStarted) return bStarted - aStarted;
        return ((ra && ra.lastRatedTs) || 0) - ((rb && rb.lastRatedTs) || 0);
      });

    const scopeLabel = currentUnitIdx === 0 ? deckObj.name : `Stage ${deckObj.stage} · Unit ${currentUnitIdx}`;
    const learnedToday = countNewWordsLearnedToday();
    const dailyQuota = deckObj.dailyQuota || 25;

    document.getElementById('cardDeckTag').textContent = scopeLabel;
    document.getElementById('cardProgressText').textContent = `今日新学 ${learnedToday}/${dailyQuota} 词 · 本组待复习 ${dueWords.length}/${activeScopeWords.length}`;
    const guideEl = document.getElementById('vocabDailyGuide');
    if (guideEl) guideEl.textContent = `📌 ${deckObj.dailyGuide || deckObj.desc}`;

    // Filterable word list (if search query is entered, search across the ENTIRE stage!)
    const q = (document.getElementById('vocabSearchInput')?.value || '').trim().toLowerCase();
    const filterMode = document.getElementById('vocabFilterSelect')?.value || 'all';
    const searchPool = q ? allStageWords : activeScopeWords;
    const visibleWords = searchPool.filter(w => {
      if (filterMode === 'due' && !isWordDue(w.id)) return false;
      if (filterMode === 'mastered' && !isWordMastered(w.id)) return false;
      if (q) {
        const hay = `${w.word} ${w.meaning} ${w.topic || ''} ${w.tip || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sliceToShow = visibleWords.slice(0, wordListLimit);
    const countEl = document.getElementById('wordListCount');
    if (countEl) {
      countEl.textContent = q
        ? `全阶段搜到 ${visibleWords.length} 词`
        : `显示 ${sliceToShow.length} / ${visibleWords.length} 词`;
    }

    const listEl = document.getElementById('wordMiniList');
    let rowsHtml = sliceToShow.length ? sliceToShow.map(w => {
      const rec = state.srsProgress[w.id];
      const badge = rec ? (rec.intervalDays >= 3 ? `✅ ${rec.intervalDays}天` : `🔁 1天`) : '🆕 待学';
      return `
        <div class="word-mini-row" data-speak-word="${w.word}">
          <div style="flex:1; min-width:0;">
            <strong>${w.word}</strong>
            ${w.topic ? `<span class="tag" style="margin-left:4px;">${w.topic}</span>` : ''}
            <div class="muted" style="font-size:12px;">${w.ipa || ''} · ${w.meaning}</div>
          </div>
          <div class="row-gap" style="flex-shrink:0;">
            <span class="tag">${badge}</span>
            <button class="btn btn-ghost btn-xs pin-card-btn" data-word-id="${w.id}" title="立即练习该词">练</button>
          </div>
        </div>
      `;
    }).join('') : `<p class="muted" style="padding:10px;">没有匹配的单词。</p>`;

    if (visibleWords.length > sliceToShow.length) {
      rowsHtml += `<button class="btn btn-ghost btn-sm full-width" id="loadMoreWordsBtn" style="margin-top:6px;">加载更多（还有 ${visibleWords.length - sliceToShow.length} 词）</button>`;
    }
    listEl.innerHTML = rowsHtml;

    const moreBtn = document.getElementById('loadMoreWordsBtn');
    if (moreBtn) {
      moreBtn.addEventListener('click', () => {
        wordListLimit += 80;
        renderVocab();
      });
    }

    listEl.querySelectorAll('.word-mini-row').forEach(row => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('.pin-card-btn')) return;
        speakText(row.dataset.speakWord, false);
      });
    });
    listEl.querySelectorAll('.pin-card-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        pinnedCardId = btn.dataset.wordId;
        renderVocab();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Pick active card (pinned card takes priority, else first due card in scope)
    const pinnedCard = pinnedCardId ? allStageWords.find(w => w.id === pinnedCardId) : null;
    if (!pinnedCard && !dueWords.length) {
      activeCard = null;
      document.getElementById('fcWord').textContent = currentUnitIdx > 0 && currentUnitIdx < units.length
        ? `🎉 Unit ${currentUnitIdx} 今日已清零！可切换下一单元 Unit ${currentUnitIdx + 1}`
        : '🎉 本阶段词库今日复习已全部清零！';
      document.getElementById('fcIpa').textContent = '太棒了';
      document.getElementById('fcPos').textContent = 'SRS';
      const topicEl = document.getElementById('fcTopic');
      if (topicEl) topicEl.textContent = '已完成';
      document.getElementById('fcRevealBtn').classList.add('hidden');
      document.getElementById('fcSpeakBtn').classList.add('hidden');
      document.getElementById('fcBack').classList.add('hidden');
      return;
    }

    activeCard = pinnedCard || dueWords[0];
    document.getElementById('fcWord').textContent = activeCard.word;
    document.getElementById('fcIpa').textContent = activeCard.ipa || '';
    document.getElementById('fcPos').textContent = activeCard.pos || '词卡';
    const topicEl = document.getElementById('fcTopic');
    if (topicEl) topicEl.textContent = activeCard.topic || `Stage ${deckObj.stage || ''}`;
    document.getElementById('fcMeaning').textContent = activeCard.meaning;
    document.getElementById('fcExample').textContent = activeCard.example || `尝试用 “${activeCard.word}” 自己造一个英文句子并大声读出！`;
    document.getElementById('fcTip').textContent = `💡 雅思贴士：${activeCard.tip || '建议大声跟读 3 遍并结合音标拼写记忆。'}`;

    document.getElementById('fcRevealBtn').classList.remove('hidden');
    document.getElementById('fcSpeakBtn').classList.remove('hidden');
    document.getElementById('fcBack').classList.add('hidden');
  }

  function rateActiveCard(rate) {
    if (!activeCard) return;
    const prev = state.srsProgress[activeCard.id] || { intervalDays: 0, reps: 0 };
    let nextDays = 1;
    let nextDueTs = Date.now();

    if (rate === 'again') {
      nextDays = 0;
      nextDueTs = 0;
      showToast('已标记「不会」，已移至本轮队尾稍后重测');
    } else if (rate === 'hard') {
      nextDays = 1;
      nextDueTs = Date.now() + 1 * 86400000;
      showToast('已安排 1 天后复习');
    } else {
      const steps = [3, 7, 15, 30, 60];
      const nextStep = steps.find(d => d > prev.intervalDays) || 60;
      nextDays = nextStep;
      nextDueTs = Date.now() + nextStep * 86400000;
      showToast(`已掌握！下次复习将在 ${nextStep} 天后`);
    }

    const now = Date.now();
    state.srsProgress[activeCard.id] = {
      intervalDays: nextDays,
      reps: prev.reps + 1,
      nextDueTs,
      lastRatedTs: now,
      firstLearnedTs: prev.firstLearnedTs || now
    };
    pinnedCardId = null;
    saveState();
    renderVocab();
  }

  // ================= VIEW 6: CALCULATOR & TOOLS =================
  function updateCalculator() {
    const rawL = Number(document.getElementById('rangeL').value);
    const rawR = Number(document.getElementById('rangeR').value);
    const bL = DATA.rawToListeningBand(rawL);
    const bR = DATA.rawToAcademicReadingBand(rawR);
    const bW = Number(document.getElementById('rangeW').value);
    const bS = Number(document.getElementById('rangeS').value);
    const overall = DATA.calcOverallBand(bL, bR, bW, bS);

    document.getElementById('valL').textContent = rawL;
    document.getElementById('valR').textContent = rawR;
    document.getElementById('bandL').textContent = bL.toFixed(1);
    document.getElementById('bandR').textContent = bR.toFixed(1);
    document.getElementById('bandW').textContent = bW.toFixed(1);
    document.getElementById('bandS').textContent = bS.toFixed(1);
    document.getElementById('calcOverall').textContent = overall.toFixed(1);

    const verdictEl = document.getElementById('calcVerdict');
    const minSub = Math.min(bL, bR, bW, bS);
    if (overall >= 6.5 && minSub >= 6.0) {
      verdictEl.textContent = '🎉 完美达标！满足绝大多数海外名校总分 6.5（单项 ≥ 6.0）要求！';
    } else if (overall >= 6.5) {
      verdictEl.textContent = `👍 总分已达 ${overall.toFixed(1)}，注意补强单项最低分（${minSub.toFixed(1)} → 6.0）。`;
    } else {
      verdictEl.textContent = `📈 距离 6.5 还差 ${(6.5 - overall).toFixed(1)} 分：优先冲刺听力/阅读至 30 题（7.0），性价比最高！`;
    }
  }

  function renderMockHistory() {
    const container = document.getElementById('mockHistoryList');
    if (!state.mockHistory.length) {
      container.innerHTML = `<p class="muted">暂无模考记录。第 22 周首次摸底与阶段五冲刺时可在此记录成长曲线。</p>`;
      return;
    }
    container.innerHTML = state.mockHistory.slice().reverse().map((m, idx) => `
      <div class="mock-row">
        <div>
          <strong>${m.label}</strong> <span class="muted">(${m.date})</span><br/>
          <span class="muted">L ${m.l} · R ${m.r} · W ${m.w} · S ${m.s}</span>
        </div>
        <div class="row-gap">
          <span class="band-chip">总分 ${m.overall}</span>
          <button class="btn btn-ghost btn-xs del-mock" data-idx="${state.mockHistory.length - 1 - idx}">删除</button>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.del-mock').forEach(btn => {
      btn.addEventListener('click', () => {
        state.mockHistory.splice(Number(btn.dataset.idx), 1);
        saveState();
        renderMockHistory();
      });
    });
  }

  function renderSyncCenter() {
    if (!SYNC) return;
    syncConfig = SYNC.loadConfig();
    const modeSel = document.getElementById('syncModeSelect');
    if (modeSel) modeSel.value = syncConfig.mode || 'auto';

    const gistBox = document.getElementById('gistConfigBox');
    if (gistBox) gistBox.classList.toggle('hidden', syncConfig.mode !== 'gist');

    const tokenInput = document.getElementById('gistTokenInput');
    const idInput = document.getElementById('gistIdInput');
    if (tokenInput) tokenInput.value = syncConfig.gistToken || '';
    if (idInput) idInput.value = syncConfig.gistId || '';

    const engineSel = document.getElementById('speechEngineSelect');
    if (engineSel) engineSel.value = state.speechEngine || 'auto';

    const lanBox = document.getElementById('syncLanInfo');
    if (lanBox) {
      if (lanServerInfo && lanServerInfo.lanUrl) {
        lanBox.classList.remove('hidden');
        lanBox.innerHTML = `
          <div>📶 <strong>局域网同步服务在线！</strong> 安卓手机连同一 Wi-Fi 打开：<code>${lanServerInfo.lanUrl}</code></div>
          <button class="btn btn-primary btn-xs" id="copyLanUrlBtn">复制手机访问网址</button>
        `;
        document.getElementById('copyLanUrlBtn').addEventListener('click', () => {
          navigator.clipboard?.writeText(lanServerInfo.lanUrl).then(
            () => showToast('已复制手机网址！'),
            () => showToast(`手机网址：${lanServerInfo.lanUrl}`)
          );
        });
      } else {
        lanBox.classList.add('hidden');
      }
    }

    const errBox = document.getElementById('syncErrorBox');
    if (errBox) {
      if (syncConfig.lastSyncError) {
        errBox.classList.remove('hidden');
        errBox.innerHTML = `<strong>⚠️ 上次同步失败原因：</strong>${syncConfig.lastSyncError}`;
      } else {
        errBox.classList.add('hidden');
      }
    }

    const statusEl = document.getElementById('syncStatusText');
    if (statusEl) {
      if (syncConfig.lastSyncAt) {
        const dt = new Date(syncConfig.lastSyncAt).toLocaleString();
        statusEl.textContent = `上次同步：${dt}（${syncConfig.lastSyncSource || '同步完成'}）`;
      } else if (lanServerInfo) {
        statusEl.textContent = '已检测到局域网同步服务，点击「立即同步」即可与电脑互通进度！';
      } else if (syncConfig.mode === 'gist' && syncConfig.gistToken) {
        statusEl.textContent = '已配置 GitHub 私有云同步，点击「立即同步」或打卡时自动同步。';
      } else {
        statusEl.textContent = '当前仅本地保存；双击电脑 start_mobile_server.bat 或配置 GitHub 私有云即可同步。';
      }
    }
  }

  function renderTools() {
    renderSyncCenter();
    updateCalculator();
    renderMockHistory();
  }

  // ================= POMODORO TIMER =================
  let pomoSeconds = 25 * 60;
  let pomoRunning = false;
  let pomoInterval = null;
  let pomoInitialMinutes = 25;

  function renderPomoDisplay() {
    const m = String(Math.floor(pomoSeconds / 60)).padStart(2, '0');
    const s = String(pomoSeconds % 60).padStart(2, '0');
    document.getElementById('pomoDisplay').textContent = `${m}:${s}`;
    const mob = document.getElementById('mobilePomoText');
    if (mob) mob.textContent = `${m}:${s}`;
  }

  function stopPomo() {
    clearInterval(pomoInterval);
    pomoRunning = false;
    document.getElementById('pomoToggle').textContent = '开始专注';
  }

  // ================= EVENT BINDINGS =================
  function initEvents() {
    // Sidebar + Mobile bottom nav
    document.querySelectorAll('.nav-item, .mnav-item').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // IPA mobile backdrop close
    const ipaBg = document.getElementById('ipaSheetBackdrop');
    if (ipaBg) ipaBg.addEventListener('click', closeIpaSheet);

    // Quick sync button in topbar
    document.getElementById('syncQuickBtn').addEventListener('click', () => {
      const canLan = (syncConfig.mode === 'auto' || syncConfig.mode === 'lan') && !!lanServerInfo;
      const canGist = syncConfig.mode === 'gist' && !!syncConfig.gistToken;
      if (canLan || canGist) runTwoWaySync(false);
      else switchView('tools');
    });

    // Mobile quick buttons
    document.getElementById('mobileResBtn').addEventListener('click', () => switchView('resources'));
    document.getElementById('mobilePomoBtn').addEventListener('click', () => {
      document.getElementById('pomoToggle').click();
      showToast(pomoRunning ? '🍅 番茄钟专注已开始' : '⏸️ 番茄钟已暂停');
    });

    // Sync center controls
    document.getElementById('syncNowBtn').addEventListener('click', () => runTwoWaySync(false));
    document.getElementById('syncModeSelect').addEventListener('change', (e) => {
      syncConfig.mode = e.target.value;
      SYNC.saveConfig(syncConfig);
      renderSyncCenter();
      if (syncConfig.mode === 'auto' && lanServerInfo) runTwoWaySync(false);
    });
    document.getElementById('saveGistCfgBtn').addEventListener('click', () => {
      syncConfig.mode = 'gist';
      syncConfig.gistToken = SYNC.cleanToken(document.getElementById('gistTokenInput').value);
      syncConfig.gistId = SYNC.cleanGistId(document.getElementById('gistIdInput').value);
      syncConfig.lastSyncError = '';
      SYNC.saveConfig(syncConfig);
      runTwoWaySync(false);
    });
    document.getElementById('copySyncBundleBtn').addEventListener('click', () => {
      const tok = SYNC.cleanToken(document.getElementById('gistTokenInput').value || syncConfig.gistToken);
      const gid = SYNC.cleanGistId(document.getElementById('gistIdInput').value || syncConfig.gistId);
      if (!tok || !gid) {
        showToast('请先在当前设备填好 Token 和 Gist ID 再复制口令');
        return;
      }
      const bundle = 'IELTS65SYNC:' + btoa(JSON.stringify({ t: tok, g: gid }));
      navigator.clipboard?.writeText(bundle).then(
        () => showToast('已复制一键同步口令！发到手机后点「粘贴配置口令」即可'),
        () => window.prompt('请手动复制以下同步口令到手机：', bundle)
      );
    });
    document.getElementById('pasteSyncBundleBtn').addEventListener('click', () => {
      const raw = window.prompt('请粘贴从电脑复制的 IELTS65SYNC:... 配置口令：');
      if (!raw) return;
      try {
        const b64 = raw.trim().replace(/^IELTS65SYNC:/, '');
        const parsed = JSON.parse(atob(b64));
        if (!parsed.t || !parsed.g) throw new Error('口令缺少字段');
        syncConfig.mode = 'gist';
        syncConfig.gistToken = SYNC.cleanToken(parsed.t);
        syncConfig.gistId = SYNC.cleanGistId(parsed.g);
        syncConfig.lastSyncError = '';
        SYNC.saveConfig(syncConfig);
        renderSyncCenter();
        runTwoWaySync(false);
      } catch {
        showToast('口令格式不正确，请重新从电脑端复制');
      }
    });
    document.getElementById('forceUpdateAppBtn').addEventListener('click', async () => {
      showToast('正在清理旧版缓存并加载最新网页（学习进度不会丢失）...');
      try {
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          for (const reg of regs) await reg.unregister();
        }
        if ('caches' in window) {
          const keys = await caches.keys();
          for (const k of keys) await caches.delete(k);
        }
      } catch {}
      location.reload();
    });
    document.getElementById('copyGistIdBtn').addEventListener('click', () => {
      const gid = document.getElementById('gistIdInput').value.trim();
      if (!gid) { showToast('尚未生成 Gist ID，请先点击同步自动创建'); return; }
      navigator.clipboard?.writeText(gid).then(
        () => showToast('已复制 Gist ID！粘贴到另一台设备即可同步'),
        () => showToast(`Gist ID: ${gid}`)
      );
    });
    document.getElementById('speechEngineSelect').addEventListener('change', (e) => {
      state.speechEngine = e.target.value;
      saveState();
      showToast('已切换单词与例句发音引擎');
    });
    document.getElementById('precacheAudioBtn').addEventListener('click', () => {
      if (!('serviceWorker' in navigator) || !navigator.serviceWorker.controller) {
        showToast('请通过局域网网址或线上 HTTPS 网址打开后，再一键离线预缓存音频');
        return;
      }
      const urls = Array.from(new Set(DATA.ipaChart.flatMap(x => [x.ukAudio, x.usAudio])));
      navigator.serviceWorker.controller.postMessage({ type: 'PRECACHE_AUDIO', urls });
      showToast('正在后台缓存全部 88 条音标音频，请稍候...');
    });
    document.getElementById('mobileThemeBtn').addEventListener('click', () => {
      document.getElementById('themeToggle').click();
    });
    document.getElementById('mobileExportBtn').addEventListener('click', () => {
      document.getElementById('exportBtn').click();
    });
    document.getElementById('mobileImportInput').addEventListener('change', (e) => {
      handleImportFile(e.target.files[0]);
      e.target.value = '';
    });

    // Theme & Accent
    document.getElementById('themeToggle').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });
    document.getElementById('accentGB').addEventListener('click', () => {
      state.accent = 'en-GB';
      saveState();
      applyAccent();
      showToast('已切换为 🇬🇧 英式发音 (en-GB)');
    });
    document.getElementById('accentUS').addEventListener('click', () => {
      state.accent = 'en-US';
      saveState();
      applyAccent();
      showToast('已切换为 🇺🇸 美式发音 (en-US)');
    });

    // Dashboard controls
    document.getElementById('dashPrevDay').addEventListener('click', () => {
      if (state.currentDay > 1) {
        state.currentDay--;
        saveState();
        renderDashboard();
      }
    });
    document.getElementById('dashNextDay').addEventListener('click', () => {
      if (state.currentDay < 252) {
        state.currentDay++;
        saveState();
        renderDashboard();
      }
    });
    document.getElementById('goPlannerBtn').addEventListener('click', () => {
      state.selectedPlannerDay = state.currentDay;
      saveState();
      switchView('planner');
    });
    document.getElementById('goIpaBtn').addEventListener('click', () => switchView('ipa'));
    document.getElementById('goGrammarBtn').addEventListener('click', () => switchView('grammar'));
    document.getElementById('goVocabBtn').addEventListener('click', () => {
      const dayObj = DATA.dailyPlan[state.currentDay - 1] || DATA.dailyPlan[0];
      const matchDeck = DATA.starterDecks.find(d => d.stage === dayObj.stage);
      if (matchDeck) currentDeckId = matchDeck.id;
      pinnedCardId = null;
      switchView('vocab');
    });

    // Planner controls
    document.getElementById('weekSelect').addEventListener('change', (e) => {
      const wk = Number(e.target.value);
      state.selectedPlannerDay = (wk - 1) * 7 + 1;
      saveState();
      renderPlanner();
    });
    document.getElementById('jumpActiveDayBtn').addEventListener('click', () => {
      state.selectedPlannerDay = state.currentDay;
      saveState();
      renderPlanner();
    });
    document.getElementById('setCurrentDayBtn').addEventListener('click', () => {
      state.currentDay = state.selectedPlannerDay;
      saveState();
      document.getElementById('currentDayBadge').textContent = `当前进度：Day ${state.currentDay} / 252`;
      showToast(`已将 Day ${state.currentDay} 设为当前学习进度日！`);
    });
    document.getElementById('dayNoteInput').addEventListener('input', (e) => {
      state.dayNotes[state.selectedPlannerDay] = e.target.value;
      if (!state.dayNotesTs) state.dayNotesTs = {};
      state.dayNotesTs[state.selectedPlannerDay] = Date.now();
      saveState();
    });

    // Resources filters
    document.querySelectorAll('#resCatFilters .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#resCatFilters .filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentResCat = btn.dataset.cat;
        renderResources();
      });
    });
    document.getElementById('resStageFilter').addEventListener('change', renderResources);
    document.getElementById('resSearchInput').addEventListener('input', renderResources);

    // IPA group filters
    document.querySelectorAll('#ipaGroupFilter .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#ipaGroupFilter .filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        ipaFilter = btn.dataset.group;
        renderIpa();
      });
    });

    // Vocab SRS controls
    document.getElementById('deckSelect').addEventListener('change', (e) => {
      currentDeckId = e.target.value;
      currentUnitIdx = pickDefaultUnitForDeck(getAllWordsInDeck(currentDeckId));
      wordListLimit = 60;
      pinnedCardId = null;
      renderVocab();
    });
    document.getElementById('unitSelect').addEventListener('change', (e) => {
      currentUnitIdx = Number(e.target.value);
      wordListLimit = 60;
      pinnedCardId = null;
      renderVocab();
    });
    document.getElementById('vocabSearchInput').addEventListener('input', () => {
      wordListLimit = 60;
      renderVocab();
    });
    document.getElementById('vocabFilterSelect').addEventListener('change', () => {
      wordListLimit = 60;
      renderVocab();
    });
    document.getElementById('fcSpeakBtn').addEventListener('click', () => {
      if (activeCard) speakText(activeCard.word, false);
    });
    document.getElementById('fcSpeakExBtn').addEventListener('click', () => {
      if (activeCard && activeCard.example) speakText(activeCard.example, false);
    });
    document.getElementById('fcRevealBtn').addEventListener('click', () => {
      document.getElementById('fcBack').classList.remove('hidden');
      document.getElementById('fcRevealBtn').classList.add('hidden');
    });
    document.querySelectorAll('.srs-buttons button').forEach(btn => {
      btn.addEventListener('click', () => rateActiveCard(btn.dataset.rate));
    });
    document.getElementById('addWordOpenBtn').addEventListener('click', () => {
      document.getElementById('customWordForm').classList.toggle('hidden');
    });
    document.getElementById('addWordCancelBtn').addEventListener('click', () => {
      document.getElementById('customWordForm').classList.add('hidden');
    });
    document.getElementById('customWordForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const word = document.getElementById('cwWord').value.trim();
      const meaning = document.getElementById('cwMeaning').value.trim();
      if (!word || !meaning) return;
      const newCard = {
        id: 'cw-' + Date.now(),
        word,
        ipa: document.getElementById('cwIpa').value.trim(),
        pos: document.getElementById('cwPos').value.trim() || '自定义',
        meaning,
        example: document.getElementById('cwExample').value.trim(),
        tip: document.getElementById('cwTip').value.trim()
      };
      if (!state.customWords[currentDeckId]) state.customWords[currentDeckId] = [];
      state.customWords[currentDeckId].push(newCard);
      saveState();
      e.target.reset();
      e.target.classList.add('hidden');
      renderVocab();
      showToast(`已将 “${word}” 加入当前词库！`);
    });
    document.getElementById('resetDeckBtn').addEventListener('click', () => {
      const allW = getAllWordsInDeck(currentDeckId);
      const targetWords = currentUnitIdx === 0
        ? allW
        : allW.slice((currentUnitIdx - 1) * UNIT_SIZE, currentUnitIdx * UNIT_SIZE);
      targetWords.forEach(w => delete state.srsProgress[w.id]);
      saveState();
      renderVocab();
      showToast(currentUnitIdx === 0 ? '已重置本阶段全部 SRS 复习记录' : `已重置 Unit ${currentUnitIdx} 的 SRS 复习记录`);
    });

    // Calculator controls
    ['rangeL', 'rangeR', 'rangeW', 'rangeS'].forEach(id => {
      document.getElementById(id).addEventListener('input', updateCalculator);
    });
    document.getElementById('saveMockBtn').addEventListener('click', () => {
      const label = document.getElementById('mockLabelInput').value.trim() || `模考记录 #${state.mockHistory.length + 1}`;
      const bL = DATA.rawToListeningBand(document.getElementById('rangeL').value);
      const bR = DATA.rawToAcademicReadingBand(document.getElementById('rangeR').value);
      const bW = Number(document.getElementById('rangeW').value);
      const bS = Number(document.getElementById('rangeS').value);
      const overall = DATA.calcOverallBand(bL, bR, bW, bS);
      state.mockHistory.push({
        label,
        date: todayStr(),
        l: bL.toFixed(1),
        r: bR.toFixed(1),
        w: bW.toFixed(1),
        s: bS.toFixed(1),
        overall: overall.toFixed(1)
      });
      saveState();
      document.getElementById('mockLabelInput').value = '';
      renderMockHistory();
      showToast(`已保存：${label}（总分 ${overall.toFixed(1)}）`);
    });

    // Pomodoro events
    document.getElementById('pomoMode').addEventListener('change', (e) => {
      stopPomo();
      pomoInitialMinutes = Number(e.target.value);
      pomoSeconds = pomoInitialMinutes * 60;
      renderPomoDisplay();
    });
    document.getElementById('pomoReset').addEventListener('click', () => {
      stopPomo();
      pomoSeconds = pomoInitialMinutes * 60;
      renderPomoDisplay();
    });
    document.getElementById('pomoToggle').addEventListener('click', () => {
      if (pomoRunning) {
        stopPomo();
      } else {
        pomoRunning = true;
        document.getElementById('pomoToggle').textContent = '暂停';
        pomoInterval = setInterval(() => {
          pomoSeconds--;
          renderPomoDisplay();
          if (pomoSeconds <= 0) {
            stopPomo();
            if (pomoInitialMinutes >= 15) {
              const key = todayStr();
              state.studyMinutesByDate[key] = (state.studyMinutesByDate[key] || 0) + pomoInitialMinutes;
              saveState();
              renderDashboard();
              showToast(`🎉 专注完成！已记录 ${pomoInitialMinutes} 分钟有效学时`);
            } else {
              showToast('☕ 休息结束，准备下一轮专注！');
            }
            pomoSeconds = pomoInitialMinutes * 60;
            renderPomoDisplay();
          }
        }, 1000);
      }
    });

    // Export / Import Backup
    document.getElementById('exportBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ielts65-backup-${todayStr()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已导出本地学习进度备份！');
    });

    function handleImportFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = SYNC ? SYNC.mergeStates(state, parsed) : Object.assign(cloneDefault(), parsed);
          saveState();
          applyTheme();
          applyAccent();
          renderActiveView();
          showToast('学习进度已智能合并导入！');
        } catch {
          showToast('导入失败：JSON 文件格式不正确');
        }
      };
      reader.readAsText(file);
    }

    document.getElementById('importInput').addEventListener('change', (e) => {
      handleImportFile(e.target.files[0]);
      e.target.value = '';
    });
  }

  // PWA Service Worker & Android Install Prompt
  let deferredInstallPrompt = null;
  function initPwaAndSync() {
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
      navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data && event.data.type === 'PRECACHE_AUDIO_DONE') {
          showToast(`✅ 离线缓存完成！已缓存 ${event.data.count}/${event.data.total} 条音标音频`);
        }
      });
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      const btn = document.getElementById('installPwaBtn');
      if (btn) btn.classList.remove('hidden');
    });

    const installBtn = document.getElementById('installPwaBtn');
    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          showToast('🎉 正在安装到手机桌面！');
          installBtn.classList.add('hidden');
        }
        deferredInstallPrompt = null;
      });
    }

    // Auto-pull latest progress whenever switching back to the mobile app or reconnecting
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        const canLan = (syncConfig.mode === 'auto' || syncConfig.mode === 'lan') && !!lanServerInfo;
        const canGist = syncConfig.mode === 'gist' && !!syncConfig.gistToken;
        if (canLan || canGist) runTwoWaySync(true);
      }
    });
    window.addEventListener('online', () => {
      const canLan = (syncConfig.mode === 'auto' || syncConfig.mode === 'lan') && !!lanServerInfo;
      const canGist = syncConfig.mode === 'gist' && !!syncConfig.gistToken;
      if (canLan || canGist) runTwoWaySync(true);
    });

    // Detect LAN server and auto-sync on launch
    if (SYNC) {
      SYNC.pingLanServer().then((info) => {
        lanServerInfo = info;
        if (info && (syncConfig.mode === 'auto' || syncConfig.mode === 'lan')) {
          runTwoWaySync(true);
        } else if (syncConfig.mode === 'gist' && syncConfig.gistToken) {
          runTwoWaySync(true);
        } else {
          updateSyncPill('idle', '本地模式');
        }
        if (activeViewName === 'tools') renderSyncCenter();
      });
    }
  }

  // Extensible Public Module API (makes adding new future features clean and zero-friction!)
  window.IELTS_APP = {
    getState: () => state,
    updateExtension: (moduleKey, value) => {
      if (!state.extensions) state.extensions = {};
      state.extensions[moduleKey] = value;
      saveState(true);
    },
    registerView: (viewName, title, subtitle, renderFn) => {
      viewTitles[viewName] = [title, subtitle];
      customViewRenderers[viewName] = renderFn;
    },
    switchView,
    speakText,
    playPhoneme,
    triggerSync: () => runTwoWaySync(false),
    showToast
  };

  // Boot
  applyTheme();
  applyAccent();
  renderPomoDisplay();
  initEvents();
  renderDashboard();
  initPwaAndSync();
})();
