// ── State ─────────────────────────────────────────────────────────────────────
const STATE = {
  xp: 0, hearts: 5, streak: 0, lastStudyDate: null,
  completed: {},   // { sectionId: Set of wordIndices }
  currentSection: null, currentWordIdx: 0,
  exerciseQueue: [], exerciseIdx: 0,
  selectedChip: null, selectedMatch: null,
  matchState: {}   // { left: Set of matched, right: Set of matched }
};

// ── Persistence ───────────────────────────────────────────────────────────────
function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem('kwf_state') || '{}');
    if (saved.xp !== undefined) STATE.xp = saved.xp;
    if (saved.hearts !== undefined) STATE.hearts = Math.min(saved.hearts, 5);
    if (saved.streak !== undefined) STATE.streak = saved.streak;
    if (saved.lastStudyDate) STATE.lastStudyDate = saved.lastStudyDate;
    if (saved.completed) {
      for (const [k, v] of Object.entries(saved.completed)) {
        STATE.completed[k] = new Set(v);
      }
    }
    // Streak logic: reset if missed a day
    const today = todayStr();
    if (STATE.lastStudyDate) {
      const diff = dayDiff(STATE.lastStudyDate, today);
      if (diff > 1) STATE.streak = 0;
    }
    // Refill hearts daily
    if (STATE.lastStudyDate !== today) STATE.hearts = 5;
  } catch(e) {}
}

function saveState() {
  const toSave = {
    xp: STATE.xp, hearts: STATE.hearts, streak: STATE.streak,
    lastStudyDate: STATE.lastStudyDate,
    completed: {}
  };
  for (const [k, v] of Object.entries(STATE.completed)) {
    toSave.completed[k] = [...v];
  }
  localStorage.setItem('kwf_state', JSON.stringify(toSave));
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function dayDiff(a, b) {
  return Math.round((new Date(b) - new Date(a)) / 86400000);
}

function markStudied() {
  const today = todayStr();
  if (STATE.lastStudyDate !== today) {
    if (STATE.lastStudyDate && dayDiff(STATE.lastStudyDate, today) === 1) {
      STATE.streak++;
    } else if (!STATE.lastStudyDate) {
      STATE.streak = 1;
    }
    STATE.lastStudyDate = today;
  }
  saveState();
}

function addXP(amount) {
  STATE.xp += amount;
  document.getElementById('xp-count').textContent = STATE.xp;
  saveState();
}

function loseHeart() {
  STATE.hearts = Math.max(0, STATE.hearts - 1);
  updateHeartsDisplay();
  saveState();
}

function updateHeartsDisplay() {
  const h = STATE.hearts;
  const full = '❤️'.repeat(h);
  const empty = '🖤'.repeat(5 - h);
  document.getElementById('hearts-display').textContent = full + empty;
  const exH = document.getElementById('ex-hearts');
  if (exH) exH.textContent = full + empty;
}

// ── Screen routing ────────────────────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function showHome() {
  renderHome();
  showScreen('screen-home');
}

// ── Home Screen ───────────────────────────────────────────────────────────────
function renderHome() {
  document.getElementById('streak-count').textContent = STATE.streak;
  document.getElementById('xp-count').textContent = STATE.xp;
  updateHeartsDisplay();

  // Continue button
  const lastSection = findLastActiveSection();
  const continueWrap = document.getElementById('continue-wrap');
  if (lastSection) {
    continueWrap.style.display = 'block';
    document.getElementById('btn-continue').onclick = () => showSection(lastSection.id);
  } else {
    continueWrap.style.display = 'none';
  }

  // Sections grid
  const grid = document.getElementById('sections-grid');
  grid.innerHTML = '';
  SECTIONS.forEach((sec, idx) => {
    const completed = STATE.completed[sec.id] ? [...STATE.completed[sec.id]].length : 0;
    const total = sec.words.length;
    const pct = Math.round(completed / total * 100);
    const isLocked = idx > 0 && !isSectionUnlocked(idx);
    const isDone = completed === total;

    const card = document.createElement('div');
    card.className = 'section-card' + (isLocked ? ' locked' : '') + (isDone ? ' completed' : '');
    card.innerHTML = `
      <div class="section-emoji" style="background:${sec.color}22">${sec.emoji}</div>
      <div class="section-info">
        <h3>${sec.id}. ${sec.title}</h3>
        <div class="word-count">${completed}/${total} words · ${pct}%</div>
        <div class="section-progress-bar">
          <div class="section-progress-fill" style="width:${pct}%;background:${sec.color}"></div>
        </div>
      </div>
      <div class="section-lock">${isDone ? '✅' : isLocked ? '🔒' : '▶'}</div>`;
    if (!isLocked) card.onclick = () => showSection(sec.id);
    grid.appendChild(card);
  });
}

function isSectionUnlocked(idx) {
  if (idx === 0) return true;
  const prevSec = SECTIONS[idx - 1];
  const prevCompleted = STATE.completed[prevSec.id] ? STATE.completed[prevSec.id].size : 0;
  const prevTotal = prevSec.words.length;
  return prevCompleted >= Math.ceil(prevTotal * 0.8);
}

function findLastActiveSection() {
  for (let i = SECTIONS.length - 1; i >= 0; i--) {
    const sec = SECTIONS[i];
    const completed = STATE.completed[sec.id] ? STATE.completed[sec.id].size : 0;
    if (completed > 0 && completed < sec.words.length) return sec;
  }
  // Return first incomplete section
  return SECTIONS.find(sec => {
    const completed = STATE.completed[sec.id] ? STATE.completed[sec.id].size : 0;
    return completed < sec.words.length;
  });
}

// ── Section Screen ────────────────────────────────────────────────────────────
function showSection(sectionId) {
  const sec = SECTIONS.find(s => s.id === sectionId);
  STATE.currentSection = sec;
  document.getElementById('section-title-header').textContent = sec.title;

  const hero = document.getElementById('section-hero');
  hero.innerHTML = `
    <div class="section-hero-emoji">${sec.emoji}</div>
    <h2>${sec.title}</h2>
    <p>${sec.words.length} key words · Collocations & Exercises</p>`;

  const list = document.getElementById('words-list');
  list.innerHTML = '';
  const completedSet = STATE.completed[sec.id] || new Set();

  sec.words.forEach((w, idx) => {
    const isDone = completedSet.has(idx);
    const colors = ['#58CC02','#1CB0F6','#CE82FF','#FF9600','#FF4B4B'];
    const color = colors[idx % colors.length];

    const item = document.createElement('div');
    item.className = 'word-item' + (isDone ? ' completed' : '');
    item.innerHTML = `
      <div class="word-item-icon" style="background:${color}">${w.word[0].toUpperCase()}</div>
      <div class="word-item-text">
        <strong>${w.word}</strong>
        <span>${Object.keys(w.collocations).join(' · ')}</span>
      </div>
      <div class="word-item-status">${isDone ? '✅' : '▶'}</div>`;
    item.onclick = () => startWord(sec.id, idx);
    list.appendChild(item);
  });

  document.getElementById('word-back-btn').onclick = showHome;
  showScreen('screen-section');
}

// ── Word Card ─────────────────────────────────────────────────────────────────
function startWord(sectionId, wordIdx) {
  const sec = SECTIONS.find(s => s.id === sectionId);
  STATE.currentSection = sec;
  STATE.currentWordIdx = wordIdx;
  markStudied();

  const word = sec.words[wordIdx];
  document.getElementById('word-title-header').textContent = word.word;
  document.getElementById('word-progress-label').textContent = `${wordIdx + 1}/${sec.words.length}`;

  // Render collocation card
  const cardWord = document.getElementById('card-word');
  cardWord.textContent = word.word;

  const cardCols = document.getElementById('card-collocations');
  const chipColors = ['', 'blue', 'purple', 'yellow'];
  cardCols.innerHTML = Object.entries(word.collocations).map(([group, items], gi) => `
    <div class="colloc-group">
      <h4>${group}</h4>
      <div class="colloc-items">
        ${items.map(item => `<span class="colloc-chip ${chipColors[gi] || ''}">${item}</span>`).join('')}
      </div>
    </div>`).join('');

  document.getElementById('word-back-btn').onclick = () => showSection(sectionId);
  document.getElementById('card-cta-btn').onclick = () => startExercises(sectionId, wordIdx);

  showScreen('screen-word');
}

// ── Exercises ─────────────────────────────────────────────────────────────────
function startExercises(sectionId, wordIdx) {
  const sec = SECTIONS.find(s => s.id === sectionId);
  const word = sec.words[wordIdx];

  // Build exercise queue: all fills + match
  STATE.exerciseQueue = [];
  (word.fills || []).forEach((f, i) => {
    STATE.exerciseQueue.push({ type: 'fill', data: f });
  });
  if (word.match && word.match.pairs && word.match.pairs.length >= 2) {
    STATE.exerciseQueue.push({ type: 'match', data: word.match });
  }

  STATE.exerciseIdx = 0;
  showNextExercise(sectionId, wordIdx);
}

function showNextExercise(sectionId, wordIdx) {
  if (STATE.exerciseIdx >= STATE.exerciseQueue.length) {
    completeWord(sectionId, wordIdx);
    return;
  }

  const ex = STATE.exerciseQueue[STATE.exerciseIdx];
  const total = STATE.exerciseQueue.length;
  const progress = ((STATE.exerciseIdx) / total * 100) + '%';
  document.getElementById('ex-progress-bar').style.width = progress;
  updateHeartsDisplay();

  document.getElementById('ex-back-btn').onclick = () => showSection(sectionId);

  if (ex.type === 'fill') renderFillExercise(ex.data, sectionId, wordIdx);
  else renderMatchExercise(ex.data, sectionId, wordIdx);

  showScreen('screen-exercise');
}

// ── Fill Exercise ─────────────────────────────────────────────────────────────
function renderFillExercise(data, sectionId, wordIdx) {
  document.getElementById('fill-exercise').style.display = 'flex';
  document.getElementById('match-exercise').style.display = 'none';

  STATE.selectedChip = null;
  const feedback = document.getElementById('fill-feedback');
  feedback.style.display = 'none';
  feedback.className = 'feedback-area';

  // Sentence with blank
  const sentEl = document.getElementById('fill-sentence');
  sentEl.innerHTML = data.s.replace('___', '<span class="blank" id="the-blank">___</span>');

  // Word bank - shuffle options
  const opts = [...data.opts].sort(() => Math.random() - 0.5);
  const bank = document.getElementById('word-bank');
  bank.innerHTML = '';
  opts.forEach(opt => {
    const chip = document.createElement('div');
    chip.className = 'word-chip';
    chip.textContent = opt;
    chip.onclick = () => selectChip(chip, opt, data.a);
    bank.appendChild(chip);
  });

  const checkBtn = document.getElementById('fill-check-btn');
  checkBtn.className = 'btn-check';
  checkBtn.textContent = 'Check';
  checkBtn.disabled = true;
  checkBtn.onclick = () => checkFill(data, sectionId, wordIdx);
}

function selectChip(chipEl, value, answer) {
  // Deselect all
  document.querySelectorAll('.word-chip:not(.used)').forEach(c => c.classList.remove('selected'));
  chipEl.classList.add('selected');
  STATE.selectedChip = { el: chipEl, value };

  // Update blank
  const blank = document.getElementById('the-blank');
  if (blank) { blank.textContent = value; blank.classList.add('filled'); }

  const checkBtn = document.getElementById('fill-check-btn');
  checkBtn.className = 'btn-check active';
  checkBtn.disabled = false;
}

function checkFill(data, sectionId, wordIdx) {
  if (!STATE.selectedChip) return;
  const correct = STATE.selectedChip.value === data.a;
  const feedback = document.getElementById('fill-feedback');

  if (correct) {
    STATE.selectedChip.el.classList.add('correct');
    feedback.className = 'feedback-area correct';
    feedback.innerHTML = `✓ Correct! <em>${data.a}</em>`;
    feedback.style.display = 'block';
    addXP(10);
    const btn = document.getElementById('fill-check-btn');
    btn.textContent = 'Continue →';
    btn.className = 'btn-check active';
    btn.onclick = () => {
      STATE.exerciseIdx++;
      showNextExercise(sectionId, wordIdx);
    };
  } else {
    STATE.selectedChip.el.classList.add('wrong');
    STATE.selectedChip.el.classList.remove('selected');
    feedback.className = 'feedback-area wrong';
    feedback.innerHTML = `✗ Correct answer: <em>${data.a}</em>`;
    feedback.style.display = 'block';
    loseHeart();
    STATE.selectedChip = null;
    // Reset blank
    const blank = document.getElementById('the-blank');
    if (blank) { blank.textContent = '___'; blank.classList.remove('filled'); }
    // Reset check button
    const btn = document.getElementById('fill-check-btn');
    btn.className = 'btn-check';
    btn.disabled = true;
    btn.textContent = 'Check';
    btn.onclick = () => checkFill(data, sectionId, wordIdx);
    // Mark used chip
    STATE.selectedChip = null;
  }
}

// ── Match Exercise ────────────────────────────────────────────────────────────
function renderMatchExercise(data, sectionId, wordIdx) {
  document.getElementById('fill-exercise').style.display = 'none';
  document.getElementById('match-exercise').style.display = 'flex';

  const feedback = document.getElementById('match-feedback');
  feedback.style.display = 'none';

  STATE.selectedMatch = null;
  STATE.matchState = { matched: new Set(), totalPairs: data.pairs.length };

  const area = document.getElementById('match-area');
  // Shuffle rights
  const shuffledRights = [...data.pairs.map((p,i) => ({text: p[1], idx: i}))].sort(() => Math.random() - 0.5);

  area.innerHTML = '';
  data.pairs.forEach((pair, i) => {
    // Left
    const left = document.createElement('div');
    left.className = 'match-item';
    left.dataset.side = 'left';
    left.dataset.idx = i;
    left.textContent = pair[0];
    left.onclick = () => selectMatch(left, 'left', i, data, sectionId, wordIdx);
    area.appendChild(left);

    // Right (shuffled)
    const rightData = shuffledRights[i];
    const right = document.createElement('div');
    right.className = 'match-item';
    right.dataset.side = 'right';
    right.dataset.idx = rightData.idx;
    right.textContent = rightData.text;
    right.onclick = () => selectMatch(right, 'right', rightData.idx, data, sectionId, wordIdx);
    area.appendChild(right);
  });

  const checkBtn = document.getElementById('match-check-btn');
  checkBtn.className = 'btn-check';
  checkBtn.textContent = 'Matching...';
  checkBtn.disabled = true;
}

function selectMatch(el, side, idx, data, sectionId, wordIdx) {
  if (el.classList.contains('matched')) return;

  if (!STATE.selectedMatch) {
    // First selection
    document.querySelectorAll('.match-item:not(.matched)').forEach(e => e.classList.remove('selected'));
    el.classList.add('selected');
    STATE.selectedMatch = { el, side, idx };
  } else {
    // Second selection
    const prev = STATE.selectedMatch;
    if (prev.el === el) { el.classList.remove('selected'); STATE.selectedMatch = null; return; }
    if (prev.side === side) {
      // Same side — switch selection
      prev.el.classList.remove('selected');
      el.classList.add('selected');
      STATE.selectedMatch = { el, side, idx };
      return;
    }

    // Different sides — check match
    const leftIdx = side === 'left' ? idx : prev.idx;
    const rightIdx = side === 'right' ? idx : prev.idx;
    const leftEl = side === 'left' ? el : prev.el;
    const rightEl = side === 'right' ? el : prev.el;

    if (leftIdx === rightIdx) {
      // Correct match!
      leftEl.classList.remove('selected'); leftEl.classList.add('matched');
      rightEl.classList.remove('selected'); rightEl.classList.add('matched');
      STATE.matchState.matched.add(leftIdx);
      addXP(10);

      if (STATE.matchState.matched.size === STATE.matchState.totalPairs) {
        // All matched!
        setTimeout(() => {
          STATE.exerciseIdx++;
          showNextExercise(sectionId, wordIdx);
        }, 600);
      }
    } else {
      // Wrong match
      leftEl.classList.add('wrong-match'); rightEl.classList.add('wrong-match');
      setTimeout(() => {
        leftEl.classList.remove('wrong-match', 'selected');
        rightEl.classList.remove('wrong-match', 'selected');
      }, 500);
      loseHeart();
    }
    STATE.selectedMatch = null;
  }
}

// ── Word Complete ─────────────────────────────────────────────────────────────
function completeWord(sectionId, wordIdx) {
  if (!STATE.completed[sectionId]) STATE.completed[sectionId] = new Set();
  STATE.completed[sectionId].add(wordIdx);
  addXP(50);
  saveState();

  const sec = SECTIONS.find(s => s.id === sectionId);
  const word = sec.words[wordIdx];
  const isLast = wordIdx === sec.words.length - 1;
  const allDone = STATE.completed[sectionId].size === sec.words.length;

  document.getElementById('complete-title').textContent = `"${word.word}" Complete!`;
  document.getElementById('xp-award').textContent = '+50 XP';
  document.getElementById('complete-stats').innerHTML = `
    Section ${sectionId}: ${STATE.completed[sectionId].size}/${sec.words.length} words done<br>
    Total XP: ⭐ ${STATE.xp}<br>
    Streak: 🔥 ${STATE.streak} days`;

  if (allDone) {
    addXP(200);
    document.getElementById('complete-next-btn').textContent = '🏆 Section Complete!';
    document.getElementById('complete-next-btn').onclick = showSectionComplete;
  } else {
    const nextIdx = findNextWord(sectionId, wordIdx);
    if (nextIdx !== -1) {
      document.getElementById('complete-next-btn').textContent = 'Next Word →';
      document.getElementById('complete-next-btn').onclick = () => startWord(sectionId, nextIdx);
    } else {
      document.getElementById('complete-next-btn').textContent = 'Back to Section';
      document.getElementById('complete-next-btn').onclick = () => showSection(sectionId);
    }
  }

  showScreen('screen-complete');
}

function findNextWord(sectionId, currentIdx) {
  const sec = SECTIONS.find(s => s.id === sectionId);
  const completed = STATE.completed[sectionId] || new Set();
  for (let i = currentIdx + 1; i < sec.words.length; i++) {
    if (!completed.has(i)) return i;
  }
  return -1;
}

function showSectionComplete() {
  const sec = STATE.currentSection;
  document.getElementById('section-trophy').innerHTML = `${sec.emoji} ${sec.title} ✅`;
  showScreen('screen-section-complete');
}

// ── Init ──────────────────────────────────────────────────────────────────────
loadState();
showHome();
