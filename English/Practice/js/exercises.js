// ============================================
// Cambridge C1 Advanced — Exercise Engine
// Generic engine that renders and scores all exercise types
// ============================================

const ExerciseEngine = (() => {

  let currentExercises = [];
  let currentAnswers = {};
  let currentTopicId = '';
  let currentBlockId = '';
  let isSubmitted = false;

  // --- Render exercises for a topic ---
  function renderTopic(blockId, topicId, container) {
    currentBlockId = blockId;
    currentTopicId = topicId;
    currentAnswers = {};
    isSubmitted = false;

    const blockData = window.BlocksData[blockId];
    if (!blockData) {
      container.innerHTML = '<div class="empty-state"><div class="empty-icon">📭</div><p>This block has no content yet. Coming soon!</p></div>';
      return;
    }

    const topic = blockData.topics.find(t => t.id === topicId);
    if (!topic) {
      container.innerHTML = '<div class="empty-state"><div class="empty-icon">🔍</div><p>Topic not found.</p></div>';
      return;
    }

    currentExercises = topic.exercises || [];
    const progress = Storage.getTopicProgress(blockId, topicId);

    let html = '';

    // Header
    html += `
      <div class="exercise-header">
        <h2>${topic.title}</h2>
        <div class="exercise-meta">
          <span class="exercise-counter">📝 ${currentExercises.length} exercises</span>
          ${progress.attempts > 0 ? `<span class="exercise-counter">🏆 Best: ${progress.bestScore}%</span>` : ''}
          ${progress.attempts > 0 ? `<span class="exercise-counter">🔄 Attempts: ${progress.attempts}</span>` : ''}
        </div>
      </div>
    `;

    // Theory section
    if (topic.theory) {
      html += `
        <div class="theory-section">
          <button class="theory-toggle" onclick="ExerciseEngine.toggleTheory()" id="theory-toggle">
            <span class="toggle-icon">▶</span> 📖 Study the theory first
          </button>
          <div class="theory-content" id="theory-content">
            ${topic.theory}
          </div>
        </div>
      `;
    }

    // Exercises
    html += '<div id="exercises-list">';
    currentExercises.forEach((ex, idx) => {
      html += renderExercise(ex, idx);
    });
    html += '</div>';

    // Action bar
    html += `
      <div class="action-bar" id="action-bar">
        <button class="btn btn-secondary" onclick="App.navigate('block', { blockId: '${blockId}' })">
          ← Back to topics
        </button>
        <button class="btn btn-primary btn-lg" onclick="ExerciseEngine.submit()" id="submit-btn">
          ✓ Check answers
        </button>
      </div>
    `;

    container.innerHTML = html;
  }

  // --- Render individual exercise ---
  function renderExercise(ex, index) {
    const num = index + 1;
    let html = `<div class="question-card" id="question-${index}">`;
    html += `<div class="question-number">Question ${num}</div>`;

    switch (ex.type) {
      case 'multiple-choice':
        html += renderMultipleChoice(ex, index);
        break;
      case 'fill-in-the-blank':
        html += renderFillBlank(ex, index);
        break;
      case 'key-word-transformation':
        html += renderKWT(ex, index);
        break;
      case 'error-correction':
        html += renderErrorCorrection(ex, index);
        break;
      default:
        html += `<p class="text-muted">Unknown exercise type: ${ex.type}</p>`;
    }

    // Feedback box (hidden initially)
    html += `<div class="feedback-box" id="feedback-${index}"></div>`;
    html += '</div>';
    return html;
  }

  // --- Multiple Choice ---
  function renderMultipleChoice(ex, index) {
    let html = '';
    if (ex.context) {
      html += `<div class="question-context">${ex.context}</div>`;
    }
    html += `<div class="question-text">${ex.question}</div>`;
    html += '<div class="options-grid">';

    const letters = ['A', 'B', 'C', 'D'];
    ex.options.forEach((opt, i) => {
      html += `
        <button class="option-btn" id="opt-${index}-${i}"
                onclick="ExerciseEngine.selectOption(${index}, ${i})">
          <span class="option-letter">${letters[i]}</span>
          <span>${opt}</span>
        </button>
      `;
    });

    html += '</div>';
    return html;
  }

  // --- Fill in the Blank ---
  function renderFillBlank(ex, index) {
    let html = '';
    if (ex.context) {
      html += `<div class="question-context">${ex.context}</div>`;
    }
    html += `<div class="question-text">${ex.question}</div>`;
    html += `
      <div class="fill-input-wrapper">
        <input type="text" class="fill-input" id="input-${index}"
               placeholder="Type your answer..."
               autocomplete="off" spellcheck="false"
               oninput="ExerciseEngine.recordInput(${index}, this.value)">
      </div>
    `;
    if (ex.hint) {
      html += `<div class="text-muted" style="font-size: var(--font-sm); margin-top: var(--space-xs);">💡 ${ex.hint}</div>`;
    }
    return html;
  }

  // --- Key Word Transformation ---
  function renderKWT(ex, index) {
    let html = '';
    html += `
      <div class="kwt-container">
        <div class="kwt-original">${ex.original}</div>
        <div class="kwt-keyword">KEY WORD: ${ex.keyword}</div>
        <div class="kwt-target">
          ${ex.promptBefore || ''}
          <input type="text" class="fill-input" id="input-${index}"
                 placeholder="3-6 words including '${ex.keyword}'"
                 autocomplete="off" spellcheck="false"
                 oninput="ExerciseEngine.recordInput(${index}, this.value)">
          ${ex.promptAfter || ''}
        </div>
      </div>
    `;
    if (ex.hint) {
      html += `<div class="text-muted" style="font-size: var(--font-sm);">💡 ${ex.hint}</div>`;
    }
    return html;
  }

  // --- Error Correction ---
  function renderErrorCorrection(ex, index) {
    let html = '';
    html += `<div class="question-text">${ex.question}</div>`;
    html += `<div class="question-context">Find and correct the error in the sentence above.</div>`;
    html += `
      <div class="fill-input-wrapper">
        <input type="text" class="fill-input" id="input-${index}"
               placeholder="Type the corrected sentence..."
               autocomplete="off" spellcheck="false"
               oninput="ExerciseEngine.recordInput(${index}, this.value)">
      </div>
    `;
    return html;
  }

  // --- Event Handlers ---
  function selectOption(questionIndex, optionIndex) {
    if (isSubmitted) return;

    // Deselect all options for this question
    const options = document.querySelectorAll(`[id^="opt-${questionIndex}-"]`);
    options.forEach(o => o.classList.remove('selected'));

    // Select the clicked one
    const selected = document.getElementById(`opt-${questionIndex}-${optionIndex}`);
    if (selected) selected.classList.add('selected');

    currentAnswers[questionIndex] = optionIndex;
  }

  function recordInput(questionIndex, value) {
    currentAnswers[questionIndex] = value.trim();
  }

  function toggleTheory() {
    const toggle = document.getElementById('theory-toggle');
    const content = document.getElementById('theory-content');
    if (toggle && content) {
      toggle.classList.toggle('open');
      content.classList.toggle('visible');
    }
  }

  // --- Submit & Score ---
  function submit() {
    if (isSubmitted) return;
    isSubmitted = true;

    let correct = 0;
    const total = currentExercises.length;

    currentExercises.forEach((ex, idx) => {
      const card = document.getElementById(`question-${idx}`);
      const feedback = document.getElementById(`feedback-${idx}`);
      const answer = currentAnswers[idx];
      let isCorrect = false;

      switch (ex.type) {
        case 'multiple-choice':
          isCorrect = answer === ex.correctIndex;
          _showMCFeedback(idx, ex, isCorrect);
          break;

        case 'fill-in-the-blank':
          isCorrect = _checkTextAnswer(answer, ex.answer);
          _showInputFeedback(idx, ex, isCorrect);
          break;

        case 'key-word-transformation':
          isCorrect = _checkTextAnswer(answer, ex.answer);
          _showInputFeedback(idx, ex, isCorrect);
          break;

        case 'error-correction':
          isCorrect = _checkTextAnswer(answer, ex.answer);
          _showInputFeedback(idx, ex, isCorrect);
          break;
      }

      if (isCorrect) {
        correct++;
        card.classList.add('answered-correct');
      } else {
        card.classList.add('answered-wrong');
      }

      // Show explanation
      if (feedback) {
        feedback.classList.add('visible');
        feedback.classList.add(isCorrect ? 'correct' : 'wrong');
        let feedbackHTML = isCorrect ? '✅ Correct!' : '❌ Incorrect.';
        if (!isCorrect && ex.answer) {
          const answers = Array.isArray(ex.answer) ? ex.answer : [ex.answer];
          const answerDisplay = ex.type === 'multiple-choice' ? ex.options[ex.correctIndex] : answers[0];
          feedbackHTML += `<div class="correct-answer">Correct answer: ${answerDisplay}</div>`;
        }
        if (ex.explanation) {
          const linkedExplanation = _linkifyGrammar(ex.explanation);
          feedbackHTML += `<div style="margin-top: var(--space-sm); color: var(--text-secondary);">${linkedExplanation}</div>`;
        }
        feedback.innerHTML = feedbackHTML;
      }
    });

    // Save result
    Storage.saveTopicResult(currentBlockId, currentTopicId, correct, total);

    // Update action bar with results
    const actionBar = document.getElementById('action-bar');
    if (actionBar) {
      const percentage = Math.round((correct / total) * 100);
      actionBar.innerHTML = `
        <button class="btn btn-secondary" onclick="App.navigate('block', { blockId: '${currentBlockId}' })">
          ← Back to topics
        </button>
        <div style="display: flex; align-items: center; gap: var(--space-md);">
          <span style="font-size: var(--font-lg); font-weight: 700;">
            ${correct}/${total} (${percentage}%)
          </span>
          <button class="btn btn-primary" onclick="App.navigate('topic', { blockId: '${currentBlockId}', topicId: '${currentTopicId}' })">
            🔄 Try again
          </button>
        </div>
      `;
    }

    // Scroll to top to see results
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Show confetti if great score
    if (correct / total >= 0.8) {
      _showConfetti();
    }

    // Show toast
    const pct = Math.round((correct / total) * 100);
    if (pct >= 80) {
      App.showToast(`🎉 Great job! ${pct}% — Keep it up!`, 'success');
    } else if (pct >= 60) {
      App.showToast(`👍 ${pct}% — Good progress, review the mistakes.`, 'success');
    } else {
      App.showToast(`📚 ${pct}% — Review the theory and try again.`, 'error');
    }
  }

  // --- Answer checking helpers ---
  function _checkTextAnswer(userAnswer, correctAnswer) {
    if (!userAnswer) return false;

    const normalize = (s) => {
      return s
        .toLowerCase()
        .trim()
        // Normalize quotes/apostrophes first
        .replace(/[''`]/g, "'")
        // Expand contractions → canonical expanded form
        .replace(/\bcan't\b/g, 'cannot')
        .replace(/\bcan not\b/g, 'cannot')
        .replace(/\bcouldn't\b/g, 'could not')
        .replace(/\bwouldn't\b/g, 'would not')
        .replace(/\bshouldn't\b/g, 'should not')
        .replace(/\bmustn't\b/g, 'must not')
        .replace(/\bwon't\b/g, 'will not')
        .replace(/\bdon't\b/g, 'do not')
        .replace(/\bdoesn't\b/g, 'does not')
        .replace(/\bdidn't\b/g, 'did not')
        .replace(/\bhaven't\b/g, 'have not')
        .replace(/\bhasn't\b/g, 'has not')
        .replace(/\bhadn't\b/g, 'had not')
        .replace(/\bisn't\b/g, 'is not')
        .replace(/\baren't\b/g, 'are not')
        .replace(/\bwasn't\b/g, 'was not')
        .replace(/\bweren't\b/g, 'were not')
        .replace(/\bneedn't\b/g, 'need not')
        .replace(/\bdaren't\b/g, 'dare not')
        .replace(/\bI'm\b/g, 'i am')
        .replace(/\bI've\b/g, 'i have')
        .replace(/\bI'll\b/g, 'i will')
        .replace(/\bI'd\b/g, 'i would')
        .replace(/\bhe's\b/g, 'he is')
        .replace(/\bshe's\b/g, 'she is')
        .replace(/\bit's\b/g, 'it is')
        .replace(/\bwe're\b/g, 'we are')
        .replace(/\bthey're\b/g, 'they are')
        .replace(/\byou're\b/g, 'you are')
        .replace(/\bwe've\b/g, 'we have')
        .replace(/\bthey've\b/g, 'they have')
        .replace(/\byou've\b/g, 'you have')
        .replace(/\bwe'll\b/g, 'we will')
        .replace(/\bthey'll\b/g, 'they will')
        .replace(/\byou'll\b/g, 'you will')
        .replace(/\bhe'll\b/g, 'he will')
        .replace(/\bshe'll\b/g, 'she will')
        .replace(/\bwe'd\b/g, 'we would')
        .replace(/\bthey'd\b/g, 'they would')
        .replace(/\bthere's\b/g, 'there is')
        .replace(/\bthat's\b/g, 'that is')
        // Strip ALL remaining punctuation (after contraction expansion)
        .replace(/[.,!?;:'"-]/g, '')
        // Normalize whitespace
        .replace(/\s+/g, ' ')
        .trim();
    };
    const userNorm = normalize(userAnswer);

    if (Array.isArray(correctAnswer)) {
      return correctAnswer.some(a => normalize(a) === userNorm);
    }
    return normalize(correctAnswer) === userNorm;
  }

  // --- Grammar Reference Linking ---
  // Maps readable names to GrammarReference keys
  const _grammarLinkMap = [
    // Order matters: longer phrases first to avoid partial matches
    { pattern: /\bPresent Perfect Continuous\b/gi, key: 'present-perfect-continuous' },
    { pattern: /\bPast Perfect Continuous\b/gi, key: 'past-perfect-continuous' },
    { pattern: /\bFuture Perfect Continuous\b/gi, key: 'future-perfect-continuous' },
    { pattern: /\bPresent Perfect Simple\b/gi, key: 'present-perfect' },
    { pattern: /\bPresent Perfect\b/gi, key: 'present-perfect' },
    { pattern: /\bPast Perfect Simple\b/gi, key: 'past-perfect' },
    { pattern: /\bPast Perfect\b/gi, key: 'past-perfect' },
    { pattern: /\bFuture Perfect\b/gi, key: 'future-perfect' },
    { pattern: /\bPresent Continuous\b/gi, key: 'present-continuous' },
    { pattern: /\bPast Continuous\b/gi, key: 'past-continuous' },
    { pattern: /\bFuture Continuous\b/gi, key: 'future-continuous' },
    { pattern: /\bPresent Simple\b/gi, key: 'present-simple' },
    { pattern: /\bPast Simple\b/gi, key: 'past-simple' },
    { pattern: /\bFuture Simple\b/gi, key: 'future-simple' },
    { pattern: /\bMixed [Cc]onditional[s]?\b/g, key: 'mixed-conditionals' },
    { pattern: /\bZero [Cc]onditional\b/g, key: 'zero-conditional' },
    { pattern: /\bFirst [Cc]onditional\b/g, key: 'first-conditional' },
    { pattern: /\bSecond [Cc]onditional\b/g, key: 'second-conditional' },
    { pattern: /\bThird [Cc]onditional\b/g, key: 'third-conditional' },
    { pattern: /\bPersonal [Pp]assive\b/g, key: 'personal-impersonal-passive' },
    { pattern: /\bImpersonal [Pp]assive\b/g, key: 'personal-impersonal-passive' },
    { pattern: /\b[Pp]assive [Vv]oice\b/g, key: 'passive-voice' },
    { pattern: /\b[Pp]assive [Mm]odal [Pp]erfect\b/g, key: 'passive-voice' },
    { pattern: /\b[Rr]eported [Ss]peech\b/g, key: 'reported-speech' },
    { pattern: /\b[Rr]eporting [Vv]erb [Pp]attern[s]?\b/g, key: 'reporting-verb-patterns' },
    { pattern: /\b[Nn]egative [Ii]nversion\b/g, key: 'inversion' },
    { pattern: /\b[Ii]nversion\b/g, key: 'inversion' },
    { pattern: /\b[Cc]left [Ss]entence[s]?\b/g, key: 'cleft-sentences' },
    { pattern: /\b[Ss]ubjunctive\b/g, key: 'subjunctive' },
    { pattern: /\b[Pp]articiple [Cc]lause[s]?\b/g, key: 'participle-clauses' },
    { pattern: /\b[Mm]odals? for [Dd]eduction\b/g, key: 'modals-deduction' },
    { pattern: /\b[Mm]odals?\s*\+\s*have\s*\+\s*V3\b/g, key: 'modals-deduction' },
    { pattern: /\b[Ss]tate [Vv]erb[s]?\b/g, key: 'present-simple' },
    { pattern: /\b[Ww]ish\s*\/?\s*[Ii]f [Oo]nly\b/g, key: 'wish-if-only' },
    { pattern: /\b[Nn]on-defining [Rr]elative [Cc]lause[s]?\b/g, key: 'non-defining-relative-clause' },
    { pattern: /\b[Dd]efining [Rr]elative [Cc]lause[s]?\b/g, key: 'defining-relative-clause' },
    { pattern: /\b[Rr]elative [Cc]lause[s]? with [Pp]reposition[s]?\b/g, key: 'relative-prepositions' },
    { pattern: /\b[Ww]ould [Rr]ather\b/g, key: 'would-rather' },
    { pattern: /\b[Cc]onditional [Ii]nversion\b/g, key: 'conditional-inversion' },
    { pattern: /\b[Ii]nversion in [Cc]onditional[s]?\b/g, key: 'conditional-inversion' },
    { pattern: /\b[Gg]erund[s]?\s*(?:&|and)\s*[Ii]nfinitive[s]?\b/g, key: 'gerunds-infinitives' },
    { pattern: /\bneedn't have\b/gi, key: 'neednt-have' },
    { pattern: /\bdidn't need to\b/gi, key: 'neednt-have' },
  ];

  function _linkifyGrammar(text) {
    if (!window.GrammarReference) return text;

    // Use a two-pass approach: first replace matches with tokens,
    // then expand tokens to HTML links. This prevents regex from
    // matching inside already-created link HTML.
    let result = text;
    const tokens = [];

    for (const { pattern, key } of _grammarLinkMap) {
      if (!window.GrammarReference[key]) continue;
      const ref = window.GrammarReference[key];

      // Reset regex lastIndex for global patterns
      pattern.lastIndex = 0;

      result = result.replace(pattern, (match) => {
        // Check if this match position is inside an existing token
        // by checking if the text around it contains token markers
        const tokenId = `%%GREF_${tokens.length}%%`;
        tokens.push({
          id: tokenId,
          html: `<a href="#" class="grammar-link" onclick="event.preventDefault(); ExerciseEngine.showGrammarRef('${key}')" title="📖 ${ref.title}">${match}</a>`
        });
        return tokenId;
      });
    }

    // Expand all tokens to HTML
    for (const { id, html } of tokens) {
      result = result.replace(id, html);
    }

    return result;
  }

  // --- Show Grammar Reference Panel ---
  function showGrammarRef(key) {
    const ref = window.GrammarReference && window.GrammarReference[key];
    if (!ref) return;

    // Remove existing panel if any
    const existing = document.getElementById('grammar-ref-panel');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'grammar-ref-panel';
    overlay.className = 'grammar-ref-overlay';
    overlay.innerHTML = `
      <div class="grammar-ref-panel">
        <div class="grammar-ref-header">
          <div>
            <span class="grammar-ref-category">${ref.category}</span>
            <h3>${ref.title}</h3>
          </div>
          <button class="btn btn-ghost" onclick="document.getElementById('grammar-ref-panel').remove()" style="font-size: var(--font-xl);">&times;</button>
        </div>
        <div class="grammar-ref-body">
          ${ref.content}
        </div>
      </div>
    `;

    // Close on overlay click
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });

    // Close on Escape
    const escHandler = (e) => {
      if (e.key === 'Escape') {
        overlay.remove();
        document.removeEventListener('keydown', escHandler);
      }
    };
    document.addEventListener('keydown', escHandler);

    document.body.appendChild(overlay);

    // Animate in
    requestAnimationFrame(() => overlay.classList.add('visible'));
  }

  function _showMCFeedback(idx, ex, isCorrect) {
    // Disable all options
    const options = document.querySelectorAll(`[id^="opt-${idx}-"]`);
    options.forEach(o => {
      o.classList.add('disabled');
    });

    // Highlight correct
    const correctBtn = document.getElementById(`opt-${idx}-${ex.correctIndex}`);
    if (correctBtn) correctBtn.classList.add('correct');

    // Highlight wrong selection
    const selected = currentAnswers[idx];
    if (selected !== undefined && selected !== ex.correctIndex) {
      const wrongBtn = document.getElementById(`opt-${idx}-${selected}`);
      if (wrongBtn) wrongBtn.classList.add('wrong');
    }
  }

  function _showInputFeedback(idx, ex, isCorrect) {
    const input = document.getElementById(`input-${idx}`);
    if (input) {
      input.classList.add(isCorrect ? 'correct' : 'wrong');
      input.setAttribute('readonly', true);
    }
  }

  function _showConfetti() {
    const colors = ['#6366f1', '#8b5cf6', '#a78bfa', '#10b981', '#f59e0b', '#3b82f6'];
    for (let i = 0; i < 50; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = Math.random() * 1 + 's';
      piece.style.animationDuration = (2 + Math.random() * 2) + 's';
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 5000);
    }
  }

  return {
    renderTopic,
    selectOption,
    recordInput,
    toggleTheory,
    submit,
    showGrammarRef,
  };
})();
