// IELTS 6.5 Hub — Modular Grammar Study Zone (uses window.IELTS_APP extension API for automatic two-way sync!)
(function () {
  const UNITS = window.IELTS_GRAMMAR_DATA || [];
  const APP = window.IELTS_APP;
  if (!APP || !UNITS.length) return;

  let activeStageFilter = 'all';
  let searchQuery = '';
  let selectedUnitId = UNITS[0].id;
  // In-memory quiz answer selections per unit: { unitId: { qIdx: chosenIdx } }
  const sessionAnswers = {};

  function getGrammarState() {
    const st = APP.getState();
    const g = (st.extensions && st.extensions.grammar) || {};
    return {
      mastered: g.mastered || {},   // unitId: true
      quizBest: g.quizBest || {},   // unitId: number (0..3)
      notes: g.notes || {}          // unitId: string
    };
  }

  function saveGrammarState(nextG) {
    APP.updateExtension('grammar', nextG);
  }

  function renderGrammarView() {
    const root = document.getElementById('grammarAppRoot');
    if (!root) return;

    const gState = getGrammarState();
    const masteredCount = Object.keys(gState.mastered).length;
    const totalQuizPassed = UNITS.filter(u => (gState.quizBest[u.id] || 0) === u.quiz.length).length;

    const filteredUnits = UNITS.filter(u => {
      if (activeStageFilter === 'unmastered' && gState.mastered[u.id]) return false;
      if (activeStageFilter !== 'all' && activeStageFilter !== 'unmastered' && u.stage !== Number(activeStageFilter)) return false;
      if (searchQuery) {
        const hay = `${u.title} ${u.coreRule} ${u.weekRef} ${u.level} ${(u.formulas || []).join(' ')}`.toLowerCase();
        if (!hay.includes(searchQuery)) return false;
      }
      return true;
    });

    const currentUnit = UNITS.find(u => u.id === selectedUnitId) || filteredUnits[0] || UNITS[0];
    selectedUnitId = currentUnit.id;
    const curIndex = UNITS.findIndex(u => u.id === currentUnit.id);
    const isMastered = !!gState.mastered[currentUnit.id];
    const bestScore = gState.quizBest[currentUnit.id] || 0;
    const unitAns = sessionAnswers[currentUnit.id] || {};

    const stageCounts = [1, 2, 3, 4, 5].map(s => UNITS.filter(u => u.stage === s).length);

    root.innerHTML = `
      <div class="card grammar-hero">
        <div class="card-header" style="margin-bottom:10px;">
          <div>
            <h2>📐 零基础 → 雅思 6.5 全套交互语法专区（30 核心单元 · 90 实战题）</h2>
            <p class="muted">完全替代《红宝书》+《蓝宝书》+ 雅思写作语法书：学完一节立刻做 3 题随堂检测，掌握进度电脑与手机自动双向同步！</p>
          </div>
          <div class="row-gap">
            <span class="ipa-progress-pill">已掌握：<strong>${masteredCount} / ${UNITS.length}</strong></span>
            <span class="tag tag-primary">满分通关：${totalQuizPassed} 单元</span>
          </div>
        </div>
        <div class="progress-track" style="margin-bottom:12px;">
          <div class="progress-fill fill-emerald" style="width:${Math.round((masteredCount / UNITS.length) * 100)}%"></div>
        </div>
        <div class="filter-bar" style="gap:8px;">
          <div class="filter-pills" id="grammarStagePills">
            <button class="filter-pill ${activeStageFilter === 'all' ? 'active' : ''}" data-sf="all">全部 (${UNITS.length})</button>
            <button class="filter-pill ${activeStageFilter === '1' ? 'active' : ''}" data-sf="1">Stage 1 启蒙 (${stageCounts[0]})</button>
            <button class="filter-pill ${activeStageFilter === '2' ? 'active' : ''}" data-sf="2">Stage 2 基础 (${stageCounts[1]})</button>
            <button class="filter-pill ${activeStageFilter === '3' ? 'active' : ''}" data-sf="3">Stage 3 复合句 (${stageCounts[2]})</button>
            <button class="filter-pill ${activeStageFilter === '4' ? 'active' : ''}" data-sf="4">Stage 4 雅思专项 (${stageCounts[3]})</button>
            <button class="filter-pill ${activeStageFilter === '5' ? 'active' : ''}" data-sf="5">Stage 5 6.5排雷 (${stageCounts[4]})</button>
            <button class="filter-pill ${activeStageFilter === 'unmastered' ? 'active' : ''}" data-sf="unmastered">待强化</button>
          </div>
          <input type="search" id="grammarSearchInput" class="text-input" value="${searchQuery.replace(/"/g, '&quot;')}" placeholder="搜索语法点（如 定语从句 / 被动 / 小作文）..." />
        </div>
      </div>

      <div class="grammar-layout">
        <!-- Unit List -->
        <div class="card grammar-list-card">
          <div class="row-gap" style="justify-content:space-between; margin-bottom:10px;">
            <h3 style="margin:0;">课程目录（点击学习）</h3>
            <span class="muted">${filteredUnits.length} 单元</span>
          </div>
          <div class="grammar-unit-list" id="grammarUnitList">
            ${filteredUnits.length ? filteredUnits.map(u => {
              const num = UNITS.findIndex(x => x.id === u.id) + 1;
              const done = !!gState.mastered[u.id];
              const sc = gState.quizBest[u.id];
              return `
                <button class="grammar-unit-item ${u.id === currentUnit.id ? 'active' : ''} ${done ? 'mastered' : ''}" data-uid="${u.id}">
                  <div class="gu-top">
                    <span class="tag tag-primary">U${num} · S${u.stage} · ${u.weekRef}</span>
                    <span class="gu-status">${done ? '✅' : (sc !== undefined ? `📝 ${sc}/${u.quiz.length}` : '○')}</span>
                  </div>
                  <div class="gu-title">${u.title}</div>
                </button>
              `;
            }).join('') : '<p class="muted">没有找到匹配的语法单元。</p>'}
          </div>
        </div>

        <!-- Active Unit Lesson & Quiz -->
        <div class="card grammar-lesson-card" id="grammarLessonCard">
          <div class="card-header">
            <div>
              <div class="row-gap" style="margin-bottom:5px;">
                <span class="tag tag-primary">Unit ${curIndex + 1} / ${UNITS.length}</span>
                <span class="tag">Stage ${currentUnit.stage} · ${currentUnit.weekRef}</span>
                <span class="tag">${currentUnit.level}</span>
              </div>
              <h2>${currentUnit.title}</h2>
            </div>
            <button class="btn ${isMastered ? 'btn-success' : 'btn-ghost'} btn-sm" id="grammarToggleMaster">
              ${isMastered ? '✅ 已掌握本单元' : '标记已掌握'}
            </button>
          </div>

          <div class="grammar-core-box">
            <strong>💡 一句话吃透核心本质：</strong>
            <p>${currentUnit.coreRule}</p>
          </div>

          <h3>📐 核心结构公式速记</h3>
          <ul class="grammar-formula-list">
            ${currentUnit.formulas.map(f => `<li>${f}</li>`).join('')}
          </ul>

          <h3>🔊 地道双语例句（点击听英/美发音并跟读）</h3>
          <div class="grammar-examples">
            ${currentUnit.examples.map(ex => `
              <div class="grammar-ex-item">
                <div class="grammar-ex-top">
                  <span class="grammar-ex-en">${ex.en}</span>
                  <div class="row-gap" style="flex-shrink:0;">
                    <button class="btn btn-ghost btn-xs gram-speak-btn" data-en="${ex.en.replace(/"/g, '&quot;')}" data-acc="en-GB">🇬🇧 英</button>
                    <button class="btn btn-ghost btn-xs gram-speak-btn" data-en="${ex.en.replace(/"/g, '&quot;')}" data-acc="en-US">🇺🇸 美</button>
                  </div>
                </div>
                <div class="muted" style="font-size:12.5px; margin-top:4px;">${ex.zh}</div>
              </div>
            `).join('')}
          </div>

          <div class="ipa-pitfall" style="margin:14px 0;">
            <strong>⚠️ 中国考生高频避坑红线：</strong>
            <ul class="pitfall-ul">
              ${currentUnit.pitfalls.map(p => `<li>${p}</li>`).join('')}
            </ul>
          </div>

          <div class="mini-divider"></div>
          <div class="row-gap" style="justify-content:space-between; margin-bottom:10px;">
            <h3 style="margin:0;">✍️ 随堂实战检测（共 ${currentUnit.quiz.length} 题 · 历史最高 ${bestScore}/${currentUnit.quiz.length}）</h3>
            <button class="btn btn-ghost btn-xs" id="grammarRetryQuizBtn">重做本节测试</button>
          </div>

          <div class="grammar-quiz-list">
            ${currentUnit.quiz.map((qz, qi) => {
              const chosen = unitAns[qi];
              const answered = chosen !== undefined;
              return `
                <div class="quiz-card">
                  <div class="quiz-q"><strong>Q${qi + 1}.</strong> ${qz.q}</div>
                  <div class="quiz-opts">
                    ${qz.options.map((opt, oi) => {
                      let cls = 'quiz-opt';
                      if (answered) {
                        if (oi === qz.ans) cls += ' correct';
                        else if (oi === chosen) cls += ' wrong';
                      }
                      return `<button class="${cls}" data-qi="${qi}" data-oi="${oi}" ${answered ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}. ${opt}</button>`;
                    }).join('')}
                  </div>
                  ${answered ? `<div class="quiz-exp ${chosen === qz.ans ? 'ok' : 'bad'}">${chosen === qz.ans ? '✅ 回答正确！' : '❌ 答错了，再巩固一下：'}${qz.exp}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>

          <div class="mini-divider"></div>
          <h3>📝 本单元造句练习与错题笔记（自动同步）</h3>
          <textarea id="grammarUnitNote" class="note-area" style="min-height:92px;" placeholder="建议立即用本单元语法自己写 2–3 个英文句子，主动输出记得最牢...">${(gState.notes[currentUnit.id] || '').replace(/</g, '&lt;')}</textarea>

          <div class="card-footer-actions" style="justify-content:space-between;">
            <button class="btn btn-ghost btn-sm" id="grammarPrevBtn" ${curIndex <= 0 ? 'disabled' : ''}>← 上一单元</button>
            <button class="btn btn-primary btn-sm" id="grammarNextBtn" ${curIndex >= UNITS.length - 1 ? 'disabled' : ''}>下一单元 →</button>
          </div>
        </div>
      </div>
    `;

    // Bind events
    root.querySelectorAll('#grammarStagePills .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeStageFilter = btn.dataset.sf;
        renderGrammarView();
      });
    });

    const searchInput = document.getElementById('grammarSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        renderGrammarView();
        const fresh = document.getElementById('grammarSearchInput');
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(fresh.value.length, fresh.value.length);
        }
      });
    }

    root.querySelectorAll('.grammar-unit-item').forEach(item => {
      item.addEventListener('click', () => {
        selectedUnitId = item.dataset.uid;
        renderGrammarView();
        if (window.innerWidth <= 960) {
          document.getElementById('grammarLessonCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    root.querySelectorAll('.gram-speak-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        APP.speakText(btn.dataset.en, false, btn.dataset.acc);
      });
    });

    document.getElementById('grammarToggleMaster').addEventListener('click', () => {
      const next = getGrammarState();
      if (next.mastered[currentUnit.id]) {
        delete next.mastered[currentUnit.id];
        APP.showToast('已取消本语法单元掌握标记');
      } else {
        next.mastered[currentUnit.id] = true;
        APP.showToast(`🎉 已掌握 Unit ${curIndex + 1}！进度将自动同步`);
      }
      saveGrammarState(next);
      renderGrammarView();
    });

    root.querySelectorAll('.quiz-opt').forEach(optBtn => {
      optBtn.addEventListener('click', () => {
        const qi = Number(optBtn.dataset.qi);
        const oi = Number(optBtn.dataset.oi);
        if (!sessionAnswers[currentUnit.id]) sessionAnswers[currentUnit.id] = {};
        sessionAnswers[currentUnit.id][qi] = oi;

        // Compute score if all questions in this unit are answered
        const ansMap = sessionAnswers[currentUnit.id];
        const answeredCount = Object.keys(ansMap).length;
        if (answeredCount === currentUnit.quiz.length) {
          const score = currentUnit.quiz.reduce((acc, qz, idx) => acc + (ansMap[idx] === qz.ans ? 1 : 0), 0);
          const next = getGrammarState();
          next.quizBest[currentUnit.id] = Math.max(next.quizBest[currentUnit.id] || 0, score);
          if (score === currentUnit.quiz.length && !next.mastered[currentUnit.id]) {
            next.mastered[currentUnit.id] = true;
            APP.showToast(`🎉 全对通关（${score}/${currentUnit.quiz.length}）！已自动标记本单元已掌握`);
          } else {
            APP.showToast(`本节得分：${score}/${currentUnit.quiz.length}`);
          }
          saveGrammarState(next);
        }
        renderGrammarView();
      });
    });

    document.getElementById('grammarRetryQuizBtn').addEventListener('click', () => {
      sessionAnswers[currentUnit.id] = {};
      renderGrammarView();
    });

    document.getElementById('grammarUnitNote').addEventListener('input', (e) => {
      const next = getGrammarState();
      next.notes[currentUnit.id] = e.target.value;
      saveGrammarState(next);
    });

    document.getElementById('grammarPrevBtn').addEventListener('click', () => {
      if (curIndex > 0) {
        selectedUnitId = UNITS[curIndex - 1].id;
        renderGrammarView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    document.getElementById('grammarNextBtn').addEventListener('click', () => {
      if (curIndex < UNITS.length - 1) {
        selectedUnitId = UNITS[curIndex + 1].id;
        renderGrammarView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  // Register seamlessly into the core app's extensible view system!
  APP.registerView(
    'grammar',
    '语法专区（A0 → 雅思 6.5）',
    '30 个核心精讲单元 + 90 道随堂检测 · 无需买书，学练一体并双端自动同步',
    renderGrammarView
  );
})();
