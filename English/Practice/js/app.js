// ============================================
// Cambridge C1 Advanced — Main Application
// SPA Router + View Rendering
// ============================================

const App = (() => {
  let currentView = 'dashboard';
  let currentParams = {};

  // --- Initialize ---
  function init() {
    // Update streak on load
    Storage.updateData(data => {
      const today = new Date().toISOString().split('T')[0];
      if (data.lastActiveDate !== today) {
        const last = data.lastActiveDate;
        if (last) {
          const diffDays = Math.floor((new Date(today) - new Date(last)) / (1000 * 60 * 60 * 24));
          if (diffDays === 1) {
            data.streakDays = (data.streakDays || 0) + 1;
          } else if (diffDays > 1) {
            data.streakDays = 1;
          }
        } else {
          data.streakDays = 1;
        }
        data.lastActiveDate = today;
      }
    });

    // Handle browser back/forward
    window.addEventListener('popstate', (e) => {
      if (e.state) {
        currentView = e.state.view || 'dashboard';
        currentParams = e.state.params || {};
        render();
      }
    });

    // Initial render
    navigate('dashboard');
  }

  // --- Navigation ---
  function navigate(view, params = {}) {
    currentView = view;
    currentParams = params;

    // Push to history
    const state = { view, params };
    const url = `#${view}${params.blockId ? '/' + params.blockId : ''}${params.topicId ? '/' + params.topicId : ''}`;
    history.pushState(state, '', url);

    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- Main Render ---
  function render() {
    const main = document.getElementById('main-content');
    if (!main) return;

    renderHeader();

    switch (currentView) {
      case 'dashboard':
        renderDashboard(main);
        break;
      case 'block':
        renderBlockView(main);
        break;
      case 'topic':
        renderTopicView(main);
        break;
      case 'progress':
        renderProgressView(main);
        break;
      default:
        renderDashboard(main);
    }
  }

  // --- Header ---
  function renderHeader() {
    const stats = Storage.getStats();
    const headerStats = document.getElementById('header-stats');
    if (headerStats) {
      headerStats.innerHTML = `
        <div class="stat-badge" title="Days in a row">
          <span class="stat-icon">🔥</span>
          <span class="stat-value">${stats.streakDays}</span>
          <span>streak</span>
        </div>
        <div class="stat-badge" title="Total exercises done">
          <span class="stat-icon">📝</span>
          <span class="stat-value">${stats.totalExercisesDone}</span>
          <span>done</span>
        </div>
        <div class="stat-badge" title="Average score">
          <span class="stat-icon">📊</span>
          <span class="stat-value">${stats.averageScore}%</span>
          <span>avg</span>
        </div>
      `;
    }
  }

  // --- Dashboard ---
  function renderDashboard(container) {
    const stats = Storage.getStats();
    const data = Storage.getData();

    let html = '';

    // Welcome
    html += `
      <div class="welcome-section">
        <h1>Cambridge <span class="text-gradient">C1 Advanced</span></h1>
        <p>Your personal preparation tool. Follow the blocks in order, practice daily, and track your progress over months.</p>
      </div>
    `;

    // Stats row
    const startDate = new Date(data.startDate);
    const daysSince = stats.daysActive;

    html += `
      <div class="stats-row">
        <div class="card stat-card">
          <div class="stat-icon">📅</div>
          <div class="stat-value">${daysSince}</div>
          <div class="stat-label">Days since start</div>
        </div>
        <div class="card stat-card">
          <div class="stat-icon">🔥</div>
          <div class="stat-value">${stats.streakDays}</div>
          <div class="stat-label">Day streak</div>
        </div>
        <div class="card stat-card">
          <div class="stat-icon">📝</div>
          <div class="stat-value">${stats.totalExercisesDone}</div>
          <div class="stat-label">Exercises completed</div>
        </div>
        <div class="card stat-card">
          <div class="stat-icon">📊</div>
          <div class="stat-value">${stats.averageScore}%</div>
          <div class="stat-label">Average score</div>
        </div>
      </div>
    `;

    // Block cards
    html += `
      <div class="section-header">
        <h2>Study Blocks</h2>
      </div>
    `;

    html += '<div class="blocks-grid">';

    const blockIds = ['1', '2', '3', '4', '5', '6'];
    blockIds.forEach(id => {
      const blockData = window.BlocksData[id];
      if (!blockData) return;

      const progress = Storage.getBlockProgress(id);
      const isUnlocked = Storage.isBlockUnlocked(id);
      const topicCount = blockData.topics.length;
      const completedTopics = blockData.topics.filter(t => {
        const tp = progress.topics[t.id];
        return tp && tp.status === 'completed';
      }).length;
      const progressPct = topicCount > 0 ? Math.round((completedTopics / topicCount) * 100) : 0;

      let statusClass = '';
      if (!isUnlocked) statusClass = 'locked';
      else if (progress.status === 'completed') statusClass = 'completed';
      else if (progress.status === 'in_progress') statusClass = 'active';

      const hasExercises = blockData.topics.some(t => t.exercises && t.exercises.length > 0);

      html += `
        <div class="card card-interactive block-card ${statusClass}"
             onclick="${isUnlocked ? `App.navigate('block', { blockId: '${id}' })` : ''}">
          <div class="block-number">${id}</div>
          <div class="block-title">${blockData.title}</div>
          <div class="block-subtitle">${blockData.subtitle}</div>
          <div class="block-topics">
            ${blockData.topics.slice(0, 4).map(t => `<span class="block-topic-tag">${t.title.length > 20 ? t.title.substring(0, 20) + '…' : t.title}</span>`).join('')}
            ${topicCount > 4 ? `<span class="block-topic-tag">+${topicCount - 4} more</span>` : ''}
          </div>
          ${!hasExercises && isUnlocked ? '<div style="font-size: var(--font-xs); color: var(--text-muted); margin-bottom: var(--space-sm);">📦 Content coming soon</div>' : ''}
          ${blockData.parallel ? '<div style="font-size: var(--font-xs); color: var(--color-info); margin-bottom: var(--space-sm);">🔓 Always unlocked (parallel)</div>' : ''}
          <div class="progress-bar-container">
            <div class="progress-bar-fill ${progressPct === 100 ? 'success' : ''}" style="width: ${progressPct}%"></div>
          </div>
          <div class="progress-info">
            <span>${completedTopics}/${topicCount} topics</span>
            <span>${progressPct}%</span>
          </div>
        </div>
      `;
    });

    html += '</div>';

    // Data management
    html += `
      <div class="data-actions">
        <button class="btn btn-ghost btn-sm" onclick="App.exportProgress()">💾 Export progress</button>
        <button class="btn btn-ghost btn-sm" onclick="App.importProgress()">📂 Import progress</button>
        <button class="btn btn-ghost btn-sm" onclick="App.resetProgress()" style="color: var(--color-error);">🗑️ Reset all</button>
      </div>
    `;

    container.innerHTML = html;
  }

  // --- Block View ---
  function renderBlockView(container) {
    const { blockId } = currentParams;
    const blockData = window.BlocksData[blockId];

    if (!blockData) {
      container.innerHTML = '<div class="empty-state"><div class="empty-icon">🔍</div><p>Block not found.</p></div>';
      return;
    }

    const progress = Storage.getBlockProgress(blockId);
    let html = '';

    // Breadcrumb
    html += `
      <div class="breadcrumb">
        <span class="breadcrumb-item" onclick="App.navigate('dashboard')">Dashboard</span>
        <span class="breadcrumb-separator">›</span>
        <span class="breadcrumb-current">Block ${blockId}: ${blockData.title}</span>
      </div>
    `;

    // Block header
    html += `
      <div style="margin-bottom: var(--space-2xl);">
        <h2 style="margin-bottom: var(--space-sm);">
          <span class="block-number" style="margin-right: var(--space-sm);">${blockId}</span>
          ${blockData.title}
        </h2>
        <p class="text-secondary">${blockData.description}</p>
      </div>
    `;

    // Topic list
    html += '<div class="topics-list">';

    blockData.topics.forEach(topic => {
      const tp = progress.topics[topic.id] || { status: 'not_started', bestScore: 0, attempts: 0 };
      const hasExercises = topic.exercises && topic.exercises.length > 0;

      let statusIcon = '○';
      let statusClass = '';
      if (tp.status === 'completed') {
        statusIcon = '✓';
        statusClass = 'completed';
      } else if (tp.status === 'in_progress') {
        statusIcon = '◐';
        statusClass = 'in-progress';
      }

      html += `
        <div class="topic-item ${statusClass} ${!hasExercises ? 'locked' : ''}"
             onclick="${hasExercises ? `App.navigate('topic', { blockId: '${blockId}', topicId: '${topic.id}' })` : ''}"
             style="${!hasExercises ? 'opacity: 0.5; cursor: default;' : ''}">
          <div class="topic-status-icon">${statusIcon}</div>
          <div class="topic-info">
            <div class="topic-name">${topic.title}</div>
            <div class="topic-description">${topic.description}</div>
            ${!hasExercises ? '<div style="font-size: var(--font-xs); color: var(--text-muted); margin-top: 4px;">📦 Coming soon</div>' : ''}
          </div>
          ${tp.bestScore > 0 ? `<div class="topic-score">${tp.bestScore}%</div>` : ''}
          ${hasExercises ? `<div class="topic-arrow">→</div>` : ''}
        </div>
      `;
    });

    html += '</div>';

    // Back button
    html += `
      <div style="margin-top: var(--space-2xl);">
        <button class="btn btn-secondary" onclick="App.navigate('dashboard')">← Back to dashboard</button>
      </div>
    `;

    container.innerHTML = html;
  }

  // --- Topic View (Exercise Area) ---
  function renderTopicView(container) {
    const { blockId, topicId } = currentParams;

    // Breadcrumb
    const blockData = window.BlocksData[blockId];
    const blockTitle = blockData ? blockData.title : `Block ${blockId}`;

    let html = `
      <div class="breadcrumb">
        <span class="breadcrumb-item" onclick="App.navigate('dashboard')">Dashboard</span>
        <span class="breadcrumb-separator">›</span>
        <span class="breadcrumb-item" onclick="App.navigate('block', { blockId: '${blockId}' })">${blockTitle}</span>
        <span class="breadcrumb-separator">›</span>
        <span class="breadcrumb-current">Exercises</span>
      </div>
      <div class="exercise-container" id="exercise-area"></div>
    `;

    container.innerHTML = html;

    // Render exercises via engine
    const exerciseArea = document.getElementById('exercise-area');
    ExerciseEngine.renderTopic(blockId, topicId, exerciseArea);
  }

  // --- Progress View ---
  function renderProgressView(container) {
    const stats = Storage.getStats();
    const data = Storage.getData();
    const history = data.exerciseHistory || [];

    let html = `
      <div class="breadcrumb">
        <span class="breadcrumb-item" onclick="App.navigate('dashboard')">Dashboard</span>
        <span class="breadcrumb-separator">›</span>
        <span class="breadcrumb-current">Progress</span>
      </div>
      <h2 style="margin-bottom: var(--space-xl);">Your Progress</h2>
    `;

    // Overall stats
    html += `
      <div class="stats-row">
        <div class="card stat-card">
          <div class="stat-value">${stats.daysActive}</div>
          <div class="stat-label">Days active</div>
        </div>
        <div class="card stat-card">
          <div class="stat-value">${stats.streakDays}</div>
          <div class="stat-label">Current streak</div>
        </div>
        <div class="card stat-card">
          <div class="stat-value">${stats.totalExercisesDone}</div>
          <div class="stat-label">Total exercises</div>
        </div>
        <div class="card stat-card">
          <div class="stat-value">${stats.averageScore}%</div>
          <div class="stat-label">Average score</div>
        </div>
      </div>
    `;

    // Recent history
    if (history.length > 0) {
      html += '<h3 style="margin-bottom: var(--space-md);">Recent Activity</h3>';
      const recent = history.slice(-20).reverse();

      html += '<div class="topics-list">';
      recent.forEach(entry => {
        const date = new Date(entry.date);
        const dateStr = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

        html += `
          <div class="topic-item" style="cursor: default;">
            <div class="topic-status-icon" style="border-color: ${entry.percentage >= 80 ? 'var(--color-success)' : entry.percentage >= 60 ? 'var(--color-warning)' : 'var(--color-error)'}; color: ${entry.percentage >= 80 ? 'var(--color-success)' : entry.percentage >= 60 ? 'var(--color-warning)' : 'var(--color-error)'};">
              ${entry.percentage >= 80 ? '✓' : entry.percentage >= 60 ? '◐' : '✗'}
            </div>
            <div class="topic-info">
              <div class="topic-name">Block ${entry.block} — ${entry.topic}</div>
              <div class="topic-description">${dateStr}</div>
            </div>
            <div class="topic-score">${entry.score}/${entry.total} (${entry.percentage}%)</div>
          </div>
        `;
      });
      html += '</div>';
    } else {
      html += `
        <div class="empty-state">
          <div class="empty-icon">📊</div>
          <p>No exercises completed yet. Start with Block 1!</p>
        </div>
      `;
    }

    html += `
      <div style="margin-top: var(--space-2xl);">
        <button class="btn btn-secondary" onclick="App.navigate('dashboard')">← Back to dashboard</button>
      </div>
    `;

    container.innerHTML = html;
  }

  // --- Toast Notification ---
  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'toastOut var(--transition-base) forwards';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // --- Data Management ---
  function exportProgress() {
    Storage.exportData();
    showToast('✅ Progress exported!', 'success');
  }

  function importProgress() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      try {
        await Storage.importData(file);
        showToast('✅ Progress imported! Refreshing...', 'success');
        setTimeout(() => {
          navigate('dashboard');
        }, 1000);
      } catch (err) {
        showToast('❌ Failed to import: ' + err.message, 'error');
      }
    };
    input.click();
  }

  function resetProgress() {
    // Create modal
    const overlay = document.getElementById('modal-overlay');
    if (overlay) {
      overlay.innerHTML = `
        <div class="modal">
          <h3>⚠️ Reset All Progress?</h3>
          <p>This will delete ALL your progress data. This action cannot be undone. Consider exporting first.</p>
          <div class="modal-actions">
            <button class="btn btn-secondary" onclick="document.getElementById('modal-overlay').classList.remove('visible')">Cancel</button>
            <button class="btn btn-primary" style="background: var(--color-error);" onclick="App.confirmReset()">Reset everything</button>
          </div>
        </div>
      `;
      overlay.classList.add('visible');
    }
  }

  function confirmReset() {
    Storage.resetData();
    document.getElementById('modal-overlay').classList.remove('visible');
    showToast('🗑️ All progress has been reset.', 'success');
    navigate('dashboard');
  }

  return {
    init,
    navigate,
    render,
    showToast,
    exportProgress,
    importProgress,
    resetProgress,
    confirmReset,
  };
})();

// Boot the app
document.addEventListener('DOMContentLoaded', () => App.init());
