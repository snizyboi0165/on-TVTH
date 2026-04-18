// ===== APP STATE =====
const state = {
  mode: 'spelling',
  currentIndex: 0,
  checked: false,
  selectedWordIdx: null,
  wordInputs: {},
  ruleInputs: {},
  slotValues: [],
  explInput: '',
  // word usage state
  wuErrorWordInput: '',
  wuCorrectedWordInput: '',
  wuErrorTypeInput: '',
  // scores
  score: 0,
  streak: 0,
  completedSpelling: new Set(),
  completedPunct: new Set(),
  completedWordUsage: new Set(),
  // shuffle
  shuffled: false,
  shuffleOrders: { spelling: null, punctuation: null, wordusage: null },
  // all-mode tracks which sub-type and sub-index we're on
  allModePhase: 0, // 0=spelling, 1=punctuation, 2=wordusage
  allModeIndex: 0,
  completedAll: new Set(),
  allShuffleOrders: { spelling: null, punctuation: null, wordusage: null },
};

// ===== PUNCTUATION MARKS =====
const PUNCT_MARKS = [',', '.', ':', ';', '?', '!', '\u2026', '\u2014', '(', ')', '\u201c', '\u201d'];

// ===== UTILITY =====
function stripPunct(token) {
  return token.replace(/^[,.:;!?\u2026\u2014]+|[,.:;!?\u2026\u2014]+$/g, '');
}
function tokenize(sentence) {
  return sentence.replace(/\//g, ' ').split(/\s+/).map(t => stripPunct(t)).filter(t => t.length > 0);
}
function normalizeSlot(s) {
  return (s || '').trim().replace(/\s+/g, ' ')
    .replace(/[\u201c\u201d\u201e\u201f\u00ab\u00bb]/g, '"')
    .replace(/[\u2018\u2019]/g, "'").replace(/\u2026/g, '...');
}
// Normalize Vietnamese diacritics position: thoã→thõa, thoả→thỏa, hoà→hòa, etc.
function normalizeDiacritics(s) {
  if (!s) return '';
  return s.normalize('NFC').toLowerCase().trim();
}
function spellingMatch(userInput, correct) {
  if (!userInput) return false;
  const u = normalizeDiacritics(userInput);
  const c = normalizeDiacritics(correct);
  if (u === c) return true;
  // Also compare NFD decomposed forms to handle diacritic position variants
  const uNFD = userInput.normalize('NFD').toLowerCase().trim();
  const cNFD = correct.normalize('NFD').toLowerCase().trim();
  return uNFD === cNFD;
}
function fuzzyMatch(userInput, correctAnswer) {
  if (!userInput || !correctAnswer) return false;
  const u = userInput.toLowerCase().trim();
  const c = correctAnswer.toLowerCase().trim();
  if (u === c) return true;
  const keywords = c.split(/[\s,;.]+/).filter(w => w.length > 2);
  if (keywords.length === 0) return u === c;
  const matchCount = keywords.filter(kw => u.includes(kw)).length;
  return matchCount >= Math.ceil(keywords.length * 0.5);
}
function computeCorrectSlots(words, correctedText) {
  const slots = [];
  let pos = 0;
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    let wordIdx = correctedText.indexOf(word, pos);
    if (wordIdx === -1) {
      const lower = correctedText.toLowerCase();
      wordIdx = lower.indexOf(word.toLowerCase(), pos);
    }
    if (wordIdx === -1) { if (i > 0) slots.push(''); continue; }
    if (i > 0) { slots.push(correctedText.substring(pos, wordIdx).trim()); }
    pos = wordIdx + word.length;
  }
  slots.push(correctedText.substring(pos).trim());
  return slots;
}
function launchConfetti() {
  const container = document.getElementById('confetti-container');
  const colors = ['#58CC02', '#1CB0F6', '#CE82FF', '#FFC800', '#FF4B4B', '#FF9600'];
  for (let i = 0; i < 30; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    piece.style.animationDuration = (1 + Math.random()) + 's';
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (6 + Math.random() * 8) + 'px';
    container.appendChild(piece);
  }
  setTimeout(() => { container.innerHTML = ''; }, 2500);
}
function escapeHTML(str) {
  return (str||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ===== SHUFFLE =====
function generateShuffleOrder(len) {
  const arr = Array.from({length: len}, (_,i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getBaseMode() {
  if (state.mode === 'all') {
    return ['spelling','punctuation','wordusage'][state.allModePhase];
  }
  return state.mode;
}

// ===== GETTERS =====
function getRawExercises(m) {
  if (m === 'spelling') return spellingExercises;
  if (m === 'punctuation') return punctuationExercises;
  return wordUsageExercises;
}
function getExercises() {
  return getRawExercises(getBaseMode());
}
function getShuffledIndex(rawIdx) {
  const m = getBaseMode();
  const orders = state.mode === 'all' ? state.allShuffleOrders : state.shuffleOrders;
  if (state.shuffled && orders[m]) {
    return orders[m][rawIdx];
  }
  return rawIdx;
}
function getCurrentExercise() {
  const idx = state.mode === 'all' ? state.allModeIndex : state.currentIndex;
  return getExercises()[getShuffledIndex(idx)];
}
function getCurrentDisplayIndex() {
  return state.mode === 'all' ? state.allModeIndex : state.currentIndex;
}
function getCompleted() {
  if (state.mode === 'all') return state.completedAll;
  if (state.mode === 'spelling') return state.completedSpelling;
  if (state.mode === 'punctuation') return state.completedPunct;
  return state.completedWordUsage;
}
function getTotalAllExercises() {
  return spellingExercises.length + punctuationExercises.length + wordUsageExercises.length;
}
function getAllProgress() {
  let done = 0;
  const phases = ['spelling','punctuation','wordusage'];
  const lengths = [spellingExercises.length, punctuationExercises.length, wordUsageExercises.length];
  let offset = 0;
  for (let p = 0; p < 3; p++) {
    for (let i = 0; i < lengths[p]; i++) {
      if (state.completedAll.has(offset + i)) done++;
    }
    offset += lengths[p];
  }
  return done;
}
function getAllGlobalIndex() {
  const lengths = [spellingExercises.length, punctuationExercises.length, wordUsageExercises.length];
  let offset = 0;
  for (let p = 0; p < state.allModePhase; p++) offset += lengths[p];
  return offset + state.allModeIndex;
}

// ===== RENDER =====
function render() {
  const app = document.getElementById('app');
  const exercises = getExercises();
  const completed = getCompleted();
  const isAll = state.mode === 'all';
  const totalEx = isAll ? getTotalAllExercises() : exercises.length;
  const doneCount = isAll ? getAllProgress() : completed.size;
  const progress = Math.round((doneCount / totalEx) * 100);
  const phaseLabels = ['📝 Chính tả','✍️ Dấu câu','📖 Dùng từ'];

  app.innerHTML = `
    <div class="header">
      <span class="mascot">🦉</span>
      <h1>VietSpell</h1>
      <div class="subtitle">Ôn tập Chính tả · Dấu câu · Dùng từ</div>
    </div>
    <div class="score-bar">
      <div class="score-item xp"><span class="icon">⭐</span> ${state.score} XP</div>
      <div class="score-item streak"><span class="icon">🔥</span> ${state.streak} streak</div>
    </div>
    <div class="tabs tabs-4">
      <button class="tab ${state.mode==='spelling'?'active':''}" onclick="switchMode('spelling')">
        <span class="tab-icon">📝</span> Chính tả
      </button>
      <button class="tab ${state.mode==='punctuation'?'active':''}" onclick="switchMode('punctuation')">
        <span class="tab-icon">✍️</span> Dấu câu
      </button>
      <button class="tab ${state.mode==='wordusage'?'active':''}" onclick="switchMode('wordusage')">
        <span class="tab-icon">📖</span> Dùng từ
      </button>
      <button class="tab ${state.mode==='all'?'active':''}" onclick="switchMode('all')">
        <span class="tab-icon">🎯</span> Tất cả
      </button>
    </div>
    <div class="toolbar">
      <button class="tool-btn ${state.shuffled?'active':''}" onclick="toggleShuffle()">
        🔀 ${state.shuffled?'Đã đảo':'Đảo thứ tự'}
      </button>
      ${isAll ? `<span class="phase-badge">${phaseLabels[state.allModePhase]}</span>` : ''}
    </div>
    <div class="progress-container">
      <div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
      <div class="progress-text">${doneCount}/${totalEx}</div>
    </div>
    <div id="exercise-area"></div>
  `;
  const area = document.getElementById('exercise-area');
  const bm = getBaseMode();
  if (bm === 'spelling') renderSpellingExercise(area, getCurrentExercise());
  else if (bm === 'punctuation') renderPunctuationExercise(area, getCurrentExercise());
  else renderWordUsageExercise(area, getCurrentExercise());
}

// ===== SPELLING RENDER =====
function renderSpellingExercise(container, ex) {
  let wordsHTML = ex.words.map((w, i) => {
    let cls = 'word-pill', extra = '', displayText = w.text, clickAttr = '';
    if (state.checked) {
      const ua = state.wordInputs[i];
      const ok = ua !== undefined ? spellingMatch(ua, w.correct) : w.text === w.correct;
      cls += ok ? ' correct' : ' wrong';
      // After check: show the CORRECT word
      displayText = w.correct;
      if (!ok) {
        extra = `<span class="word-correction">${w.text} \u2192 ${w.correct}</span>`;
      }
      // Make clickable for explanation
      cls += ' clickable-explain';
      clickAttr = `onclick="showWordExplain(${i})"`;
    } else if (state.selectedWordIdx === i) {
      cls += ' selected';
      clickAttr = `onclick="selectWord(${i})"`;
    } else {
      clickAttr = `onclick="selectWord(${i})"`;
    }
    return `<button class="${cls}" ${clickAttr}>${displayText}${extra}</button>`;
  }).join('');

  let wordInputHTML = '';
  if (!state.checked && state.selectedWordIdx !== null) {
    const w = ex.words[state.selectedWordIdx];
    const val = state.wordInputs[state.selectedWordIdx] || '';
    const ruleVal = state.ruleInputs[state.selectedWordIdx] || '';
    wordInputHTML = `<div class="input-area"><label>✏️ Nhập từ đúng cho \u201C<strong>${w.text}</strong>\u201D:</label>
      <input type="text" id="spelling-input" value="${escapeHTML(val)}" placeholder="Nhập từ đúng..."
        onkeydown="if(event.key==='Enter')document.getElementById('rule-input-word').focus()" oninput="updateWordInput(this.value)">
    </div>
    <div class="input-area rule-input-area">
      <label>💡 Mẹo luật / quy tắc cho \u201C<strong>${w.text}</strong>\u201D:</label>
      <input type="text" id="rule-input-word" value="${escapeHTML(ruleVal)}"
        placeholder="Ví dụ: Mẹo luật cho từ láy, Từ Hán Việt nhóm 1..."
        oninput="updateWordRule(this.value)"
        onkeydown="if(event.key==='Enter')confirmWordInput()">
    </div>`;
  }

  let resultHTML = '';
  if (state.checked) {
    const wOk = ex.words.every((w,i) => { const ua=state.wordInputs[i]; return ua!==undefined?spellingMatch(ua, w.correct):w.text===w.correct; });
    resultHTML = `
      <div class="result-banner ${wOk?'success':'error'}"><h3>${wOk?'🎉 Xuất sắc!':'😔 Chưa chính xác'}</h3>
        <p>${wOk?'Bạn đã trả lời đúng tất cả!':'Xem lại các từ được tô đỏ ở trên.'}</p>
        <p class="click-hint">👆 Nhấn vào từng từ để xem giải thích chi tiết</p></div>`;
  }

  const exercises = getExercises();
  const di = getCurrentDisplayIndex();
  container.innerHTML = `<div class="exercise-card">
    <div class="exercise-label">Bài ${di+1} / ${exercises.length}</div>
    <div class="exercise-title">Sửa lỗi chính tả</div>
    <div class="exercise-instruction">Nhấn vào từ bạn cho là <strong>sai</strong> và nhập lại cho đúng. Từ nào đúng rồi thì bỏ qua.</div>
    <div class="word-grid">${wordsHTML}</div>
    ${wordInputHTML}${resultHTML}
    <div class="btn-container">
      <button class="btn btn-secondary" ${di<=0?'disabled':''} onclick="navigate(-1)">← Trước</button>
      <span class="nav-info">${di+1} / ${exercises.length}</span>
      ${state.checked?`<button class="btn btn-next" onclick="navigate(1)">Tiếp →</button>`
        :`<button class="btn btn-primary" onclick="checkAnswer()">Xác nhận</button>`}
    </div></div>`;
  if (!state.checked && state.selectedWordIdx !== null) { const inp=document.getElementById('spelling-input'); if(inp) inp.focus(); }
}

// ===== WORD EXPLANATION MODAL =====
function showWordExplain(wordIdx) {
  const ex = getCurrentExercise();
  const w = ex.words[wordIdx];
  const isWrong = w.text !== w.correct;
  const rd = ex.ruleDetail || ruleDescriptions[ex.rule] || {};
  const userCorrection = state.wordInputs[wordIdx];
  const userRule = state.ruleInputs[wordIdx];

  // Header: correct/wrong indicator
  let body = `<div class="explain-word-header ${isWrong ? 'wrong' : 'correct'}">
    <span class="explain-word-icon">${isWrong ? '❌' : '✅'}</span>
    <span class="explain-word-text">${isWrong ? `${w.text} → <strong>${w.correct}</strong>` : `<strong>${w.correct}</strong> ✔️`}</span>
  </div>`;

  // User's answers for this word
  const corrOk = userCorrection !== undefined ? spellingMatch(userCorrection, w.correct) : w.text === w.correct;
  const ruleOk = userRule ? fuzzyMatch(userRule, ex.rule) : false;
  body += `<div class="explain-section">
    <div class="explain-section-title">📝 Câu trả lời của bạn</div>
    <div class="explain-user-row ${corrOk ? 'ok' : 'fail'}">
      <span class="explain-user-label">Sửa từ:</span>
      <span class="explain-user-val">${userCorrection !== undefined ? escapeHTML(userCorrection) : '<em>(không sửa)</em>'}</span>
      <span class="explain-user-icon">${corrOk ? '✅' : '❌'}</span>
    </div>
    <div class="explain-user-row ${ruleOk ? 'ok' : 'fail'}">
      <span class="explain-user-label">Mẹo/Quy tắc:</span>
      <span class="explain-user-val">${userRule ? escapeHTML(userRule) : '<em>(chưa điền)</em>'}</span>
      <span class="explain-user-icon">${ruleOk ? '✅' : '❌'}</span>
    </div>
    <div class="explain-correct-answer"><strong>Đáp án quy tắc:</strong> ${ex.rule}</div>
  </div>`;

  // Detailed explanation for this word
  if (w.explain) {
    body += `<div class="explain-section">
      <div class="explain-section-title">🔍 Giải thích</div>
      <p>${w.explain}</p>
    </div>`;
  }

  // Full rule description
  if (rd.title) {
    body += `<div class="explain-section">
      <div class="explain-section-title">📚 Quy tắc: ${rd.title}</div>
      <div class="explain-mnemonic">${rd.mnemonic}</div>
      <p>${rd.detail.replace(/\n/g, '<br>')}</p>
    </div>`;
  }

  document.getElementById('explain-body').innerHTML = body;
  document.getElementById('word-explain-modal').classList.add('show');
}

function closeExplainModal(e) {
  if (!e || e.target.id === 'word-explain-modal') {
    document.getElementById('word-explain-modal').classList.remove('show');
  }
}

// ===== PUNCTUATION RENDER =====
function renderPunctuationExercise(container, ex) {
  if (ex.isStudy) { renderStudyCard(container, ex); return; }
  const words = tokenize(ex.original);
  const correctSlots = computeCorrectSlots(words, ex.corrected);
  if (state.slotValues.length !== words.length) state.slotValues = new Array(words.length).fill('');

  let sentenceHTML = '';
  for (let i = 0; i < words.length; i++) {
    sentenceHTML += `<span class="sentence-word">${words[i]}</span>`;
    let sv = state.slotValues[i]||'', cls='punct-slot', content='+';
    if (sv) { cls+=' filled'; content=sv; }
    if (state.checked) {
      const ok = normalizeSlot(correctSlots[i])===normalizeSlot(sv);
      const empty = normalizeSlot(correctSlots[i])===''&&normalizeSlot(sv)==='';
      cls += (empty||ok) ? ' correct' : ' wrong';
      if (!ok && correctSlots[i]) content = sv||'\u2205';
    }
    sentenceHTML += `<span class="${cls}" data-slot="${i}" ${state.checked?'':`onclick="openPicker(event,${i})"`}>${content}</span>`;
  }

  let resultHTML = '';
  if (state.checked) {
    const sOk = correctSlots.every((cs,i) => normalizeSlot(cs)===normalizeSlot(state.slotValues[i]));
    resultHTML = `
      <div class="result-banner ${sOk?'success':'error'}"><h3>${sOk?'🎉 Xuất sắc!':'😔 Chưa chính xác'}</h3>
        <div class="correct-answer"><strong>Đáp án:</strong> ${ex.corrected}</div></div>`;
  }

  const exercises = getExercises();
  const di = getCurrentDisplayIndex();
  container.innerHTML = `<div class="exercise-card">
    <div class="exercise-label">Câu ${di+1} / ${exercises.length}</div>
    <div class="exercise-title">Thêm dấu câu</div>
    <div class="exercise-instruction">Nhấn vào các ô <strong>+</strong> giữa các từ để chèn dấu câu phù hợp.</div>
    <div class="sentence-display">${sentenceHTML}</div>
    ${resultHTML}
    <div class="btn-container">
      <button class="btn btn-secondary" ${di<=0?'disabled':''} onclick="navigate(-1)">← Trước</button>
      <span class="nav-info">${di+1} / ${exercises.length}</span>
      ${state.checked?`<button class="btn btn-next" onclick="navigate(1)">Tiếp →</button>`
        :`<button class="btn btn-primary" onclick="checkAnswer()">Xác nhận</button>`}
    </div></div>`;
}

function renderStudyCard(container, ex) {
  const exercises = getExercises();
  const di = getCurrentDisplayIndex();
  container.innerHTML = `<div class="exercise-card">
    <div class="exercise-label">Câu ${di+1} / ${exercises.length}</div>
    <div class="study-card"><div class="study-label">📖 Bài tham khảo — ghi nhớ</div>
      <div class="study-text">${ex.corrected.replace(/\n/g,'<br>').replace(/\//g,'<br>')}</div></div>
    <div class="result-banner success"><h3>📝 Ghi nhớ</h3><p>${ex.explanation}</p></div>
    <div class="btn-container">
      <button class="btn btn-secondary" ${di<=0?'disabled':''} onclick="navigate(-1)">← Trước</button>
      <span class="nav-info">${di+1} / ${exercises.length}</span>
      <button class="btn btn-next" onclick="navigate(1)">Tiếp →</button>
    </div></div>`;
  getCompleted().add(state.mode==='all' ? getAllGlobalIndex() : state.currentIndex);
}

// ===== WORD USAGE RENDER =====
function renderWordUsageExercise(container, ex) {
  // Highlight the error word in the original sentence
  const highlightedOriginal = ex.original.replace(
    new RegExp(`(${ex.errorWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'i'),
    '<span class="error-highlight">$1</span>'
  );

  let inputsHTML = '';
  if (!state.checked) {
    inputsHTML = `
      <div class="input-area">
        <label>🔍 Từ/cụm từ sai trong câu:</label>
        <input type="text" value="${escapeHTML(state.wuErrorWordInput)}"
          placeholder="Nhập từ/cụm từ bạn cho là sai..."
          oninput="state.wuErrorWordInput=this.value">
      </div>
      <div class="input-area" style="margin-top:10px">
        <label>✏️ Sửa thành:</label>
        <input type="text" value="${escapeHTML(state.wuCorrectedWordInput)}"
          placeholder="Nhập từ/cụm từ đúng thay thế..."
          oninput="state.wuCorrectedWordInput=this.value">
      </div>
      <div class="input-area rule-input-area">
        <label>💡 Loại lỗi mắc phải:</label>
        <input type="text" value="${escapeHTML(state.wuErrorTypeInput)}"
          placeholder="Ví dụ: Lỗi về âm thanh, Lỗi về nghĩa biểu niệm..."
          oninput="state.wuErrorTypeInput=this.value">
      </div>`;
  }

  let resultHTML = '';
  if (state.checked) {
    const ewOk = normalizeSlot(state.wuErrorWordInput) === normalizeSlot(ex.errorWord);
    const cwOk = normalizeSlot(state.wuCorrectedWordInput) === normalizeSlot(ex.correctedWord);
    const etOk = fuzzyMatch(state.wuErrorTypeInput, ex.errorType);
    const allOk = ewOk && cwOk && etOk;

    resultHTML = `
      <div class="wu-results">
        <div class="wu-result-item ${ewOk?'correct':'wrong'}">
          <div class="wu-result-label">${ewOk?'✅':'❌'} Từ sai</div>
          <div class="wu-result-user"><strong>Bạn:</strong> ${escapeHTML(state.wuErrorWordInput)||'(chưa điền)'}</div>
          ${!ewOk?`<div class="wu-result-answer"><strong>Đáp án:</strong> ${ex.errorWord}</div>`:''}
        </div>
        <div class="wu-result-item ${cwOk?'correct':'wrong'}">
          <div class="wu-result-label">${cwOk?'✅':'❌'} Sửa thành</div>
          <div class="wu-result-user"><strong>Bạn:</strong> ${escapeHTML(state.wuCorrectedWordInput)||'(chưa điền)'}</div>
          ${!cwOk?`<div class="wu-result-answer"><strong>Đáp án:</strong> ${ex.correctedWord}</div>`:''}
        </div>
        <div class="wu-result-item ${etOk?'correct':'wrong'}">
          <div class="wu-result-label">${etOk?'✅':'❌'} Loại lỗi</div>
          <div class="wu-result-user"><strong>Bạn:</strong> ${escapeHTML(state.wuErrorTypeInput)||'(chưa điền)'}</div>
          ${!etOk?`<div class="wu-result-answer"><strong>Đáp án:</strong> ${ex.errorType}</div>`:''}
        </div>
      </div>
      <div class="result-banner ${allOk?'success':'error'}" style="margin-top:12px">
        <h3>${allOk?'🎉 Xuất sắc!':'😔 Chưa hoàn toàn chính xác'}</h3>
        <div class="correct-answer"><strong>Câu đúng:</strong> ${ex.corrected}</div>
      </div>`;
  }

  const exercises = getExercises();
  const di = getCurrentDisplayIndex();
  container.innerHTML = `<div class="exercise-card">
    <div class="exercise-label">Câu ${di+1} / ${exercises.length}</div>
    <div class="exercise-title">Sửa lỗi dùng từ</div>
    <div class="exercise-instruction">Đọc câu sau, tìm từ/cụm từ dùng <strong>sai</strong>, sửa lại và xác định <strong>loại lỗi</strong>.</div>
    <div class="sentence-display wu-sentence">${state.checked ? highlightedOriginal : ex.original}</div>
    ${inputsHTML}${resultHTML}
    <div class="btn-container">
      <button class="btn btn-secondary" ${di<=0?'disabled':''} onclick="navigate(-1)">← Trước</button>
      <span class="nav-info">${di+1} / ${exercises.length}</span>
      ${state.checked?`<button class="btn btn-next" onclick="navigate(1)">Tiếp →</button>`
        :`<button class="btn btn-primary" onclick="checkAnswer()">Xác nhận</button>`}
    </div></div>`;
}

// ===== EVENT HANDLERS =====
function switchMode(mode) {
  state.mode = mode;
  state.currentIndex = 0;
  if (mode === 'all') {
    state.allModePhase = 0;
    state.allModeIndex = 0;
    // generate shuffle orders for all if shuffled
    if (state.shuffled) {
      state.allShuffleOrders.spelling = generateShuffleOrder(spellingExercises.length);
      state.allShuffleOrders.punctuation = generateShuffleOrder(punctuationExercises.length);
      state.allShuffleOrders.wordusage = generateShuffleOrder(wordUsageExercises.length);
    }
  }
  resetExerciseState();
  render();
}

function toggleShuffle() {
  state.shuffled = !state.shuffled;
  if (state.shuffled) {
    state.shuffleOrders.spelling = generateShuffleOrder(spellingExercises.length);
    state.shuffleOrders.punctuation = generateShuffleOrder(punctuationExercises.length);
    state.shuffleOrders.wordusage = generateShuffleOrder(wordUsageExercises.length);
    if (state.mode === 'all') {
      state.allShuffleOrders.spelling = generateShuffleOrder(spellingExercises.length);
      state.allShuffleOrders.punctuation = generateShuffleOrder(punctuationExercises.length);
      state.allShuffleOrders.wordusage = generateShuffleOrder(wordUsageExercises.length);
    }
  }
  // Reset to beginning with new order
  state.currentIndex = 0;
  if (state.mode === 'all') { state.allModePhase = 0; state.allModeIndex = 0; }
  resetExerciseState();
  render();
}

function navigate(dir) {
  if (state.mode === 'all') {
    navigateAll(dir);
    return;
  }
  const ex = getExercises(); const n = state.currentIndex + dir;
  if (n < 0 || n >= ex.length) return;
  state.currentIndex = n; resetExerciseState(); render();
  window.scrollTo({top:0, behavior:'smooth'});
}

function navigateAll(dir) {
  const phaseLengths = [spellingExercises.length, punctuationExercises.length, wordUsageExercises.length];
  let phase = state.allModePhase;
  let idx = state.allModeIndex + dir;

  if (idx >= phaseLengths[phase]) {
    // Move to next phase
    phase++;
    if (phase >= 3) return; // done
    idx = 0;
  } else if (idx < 0) {
    // Move to previous phase
    phase--;
    if (phase < 0) return;
    idx = phaseLengths[phase] - 1;
  }

  state.allModePhase = phase;
  state.allModeIndex = idx;
  resetExerciseState();
  render();
  window.scrollTo({top:0, behavior:'smooth'});
}

function resetExerciseState() {
  state.checked=false; state.selectedWordIdx=null; state.wordInputs={};
  state.ruleInputs={}; state.slotValues=[]; state.explInput='';
  state.wuErrorWordInput=''; state.wuCorrectedWordInput=''; state.wuErrorTypeInput='';
  closePicker();
}
function selectWord(idx) { if(state.checked) return; state.selectedWordIdx=idx; render(); }
function updateWordInput(val) { if(state.selectedWordIdx!==null) state.wordInputs[state.selectedWordIdx]=val; }
function updateWordRule(val) { if(state.selectedWordIdx!==null) state.ruleInputs[state.selectedWordIdx]=val; }
function confirmWordInput() { state.selectedWordIdx=null; render(); }

// ===== PUNCTUATION PICKER =====
let activeSlotIdx = null;
function openPicker(evt, slotIdx) {
  evt.stopPropagation(); activeSlotIdx=slotIdx;
  const picker=document.getElementById('punct-picker');
  const rect=evt.target.getBoundingClientRect();
  let gridHTML = PUNCT_MARKS.map(m => {
    const e=m.replace(/'/g,"\\'").replace(/"/g,'&quot;');
    return `<button class="punct-btn" onclick="insertPunct('${e}')">${m}</button>`;
  }).join('');
  gridHTML += `<button class="punct-btn clear" onclick="insertPunct('')">✕ Xóa</button>`;
  picker.querySelector('.punct-picker-grid').innerHTML=gridHTML;
  picker.classList.add('show');
  const pw=260; let left=rect.left+rect.width/2-pw/2, top=rect.bottom+8;
  if(left<8) left=8; if(left+pw>window.innerWidth-8) left=window.innerWidth-pw-8;
  if(top+200>window.innerHeight) top=rect.top-200;
  picker.style.left=left+'px'; picker.style.top=top+'px'; picker.style.width=pw+'px';
}
function insertPunct(mark) {
  if(activeSlotIdx===null) return;
  state.slotValues[activeSlotIdx] = mark==='' ? '' : (state.slotValues[activeSlotIdx]||'')+mark;
  closePicker(); render();
}
function closePicker() { const p=document.getElementById('punct-picker'); if(p) p.classList.remove('show'); activeSlotIdx=null; }
document.addEventListener('click', e => {
  const p=document.getElementById('punct-picker');
  if(p&&p.classList.contains('show')&&!p.contains(e.target)&&!e.target.classList.contains('punct-slot')) closePicker();
});

// ===== CHECK ANSWER =====
function checkAnswer() {
  state.checked=true;
  const ex=getCurrentExercise();
  let allCorrect=false;

  const baseMode = getBaseMode();

  if (baseMode==='spelling') {
    const wOk=ex.words.every((w,i)=>{const ua=state.wordInputs[i]; return ua!==undefined?spellingMatch(ua, w.correct):w.text===w.correct;});
    const rOk=ex.words.some((_,i)=>{const ur=state.ruleInputs[i]; return ur?fuzzyMatch(ur,ex.rule):false;});
    allCorrect=wOk&&rOk;
  } else if (baseMode==='punctuation') {
    const words=tokenize(ex.original); const cs=computeCorrectSlots(words,ex.corrected);
    const sOk=cs.every((c,i)=>normalizeSlot(c)===normalizeSlot(state.slotValues[i]));
    allCorrect=sOk;
  } else {
    const ewOk=normalizeSlot(state.wuErrorWordInput)===normalizeSlot(ex.errorWord);
    const cwOk=normalizeSlot(state.wuCorrectedWordInput)===normalizeSlot(ex.correctedWord);
    const etOk=fuzzyMatch(state.wuErrorTypeInput,ex.errorType);
    allCorrect=ewOk&&cwOk&&etOk;
  }

  if(allCorrect){ state.score+=10; state.streak+=1; launchConfetti(); }
  else { state.streak=0; state.score+=Math.max(0,3); }
  if (state.mode === 'all') {
    getCompleted().add(getAllGlobalIndex());
  } else {
    getCompleted().add(state.currentIndex);
  }
  render();
  const banner=document.querySelector('.result-banner');
  if(banner){ banner.scrollIntoView({behavior:'smooth',block:'nearest'}); if(!allCorrect) banner.classList.add('shake'); }
}

// ===== INIT =====
render();
