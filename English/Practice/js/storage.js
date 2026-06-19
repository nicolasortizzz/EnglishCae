// ============================================
// Cambridge C1 Advanced — Storage Layer
// Handles all localStorage persistence
// ============================================

const Storage = (() => {
  const STORAGE_KEY = 'cae_prep_data';

  const defaultData = () => ({
    startDate: new Date().toISOString().split('T')[0],
    currentBlock: 1,
    streakDays: 0,
    lastActiveDate: null,
    totalExercisesDone: 0,
    blocks: {},
    exerciseHistory: [],
    settings: {
      dailyGoalMinutes: 120,
    }
  });

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultData();
      const data = JSON.parse(raw);
      // Merge with defaults to handle schema evolution
      return { ...defaultData(), ...data };
    } catch (e) {
      console.error('Storage load error:', e);
      return defaultData();
    }
  }

  function save(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Storage save error:', e);
    }
  }

  function getData() {
    return load();
  }

  function updateData(updater) {
    const data = load();
    updater(data);
    save(data);
    return data;
  }

  // --- Block Progress ---
  function getBlockProgress(blockId) {
    const data = load();
    return data.blocks[blockId] || { status: 'not_started', topics: {} };
  }

  function getTopicProgress(blockId, topicId) {
    const block = getBlockProgress(blockId);
    return block.topics[topicId] || { status: 'not_started', bestScore: 0, attempts: 0, lastAttempt: null };
  }

  function saveTopicResult(blockId, topicId, score, total) {
    return updateData(data => {
      // Initialize block if needed
      if (!data.blocks[blockId]) {
        data.blocks[blockId] = { status: 'in_progress', topics: {} };
      }

      const block = data.blocks[blockId];
      block.status = 'in_progress';

      // Initialize topic if needed
      if (!block.topics[topicId]) {
        block.topics[topicId] = { status: 'not_started', bestScore: 0, attempts: 0, lastAttempt: null };
      }

      const topic = block.topics[topicId];
      const percentage = Math.round((score / total) * 100);

      topic.attempts += 1;
      topic.lastAttempt = new Date().toISOString();
      topic.lastScore = percentage;
      topic.bestScore = Math.max(topic.bestScore, percentage);

      // Mark completed if score >= 80% and at least 2 attempts
      if (topic.bestScore >= 80 && topic.attempts >= 2) {
        topic.status = 'completed';
      } else {
        topic.status = 'in_progress';
      }

      // Record in history
      data.exerciseHistory.push({
        date: new Date().toISOString(),
        block: blockId,
        topic: topicId,
        score: score,
        total: total,
        percentage: percentage
      });

      data.totalExercisesDone += total;

      // Check if all topics in block are completed
      // (We'll need to know the total topics per block for this)
      _updateBlockCompletion(data, blockId);

      // Update streak
      _updateStreak(data);
    });
  }

  function _updateBlockCompletion(data, blockId) {
    const block = data.blocks[blockId];
    if (!block) return;

    // Get the block's topic list from the data modules
    const blockData = window.BlocksData && window.BlocksData[blockId];
    if (!blockData) return;

    const allTopicIds = blockData.topics.map(t => t.id);
    const allCompleted = allTopicIds.every(
      tid => block.topics[tid] && block.topics[tid].status === 'completed'
    );

    if (allCompleted) {
      block.status = 'completed';

      // Unlock next block (except block 4 which is always unlocked)
      const nextBlock = parseInt(blockId) + 1;
      if (nextBlock <= 6 && data.currentBlock < nextBlock) {
        data.currentBlock = nextBlock;
      }
    }
  }

  function _updateStreak(data) {
    const today = new Date().toISOString().split('T')[0];
    const last = data.lastActiveDate;

    if (!last) {
      data.streakDays = 1;
    } else if (last === today) {
      // Same day, no change
    } else {
      const lastDate = new Date(last);
      const todayDate = new Date(today);
      const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        data.streakDays += 1;
      } else if (diffDays > 1) {
        data.streakDays = 1; // Reset streak
      }
    }

    data.lastActiveDate = today;
  }

  // --- Export / Import ---
  function exportData() {
    const data = load();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cae_progress_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importData(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target.result);
          // Validate basic structure
          if (imported.startDate && imported.blocks) {
            save({ ...defaultData(), ...imported });
            resolve(true);
          } else {
            reject(new Error('Invalid data format'));
          }
        } catch (err) {
          reject(err);
        }
      };
      reader.readAsText(file);
    });
  }

  function resetData() {
    save(defaultData());
  }

  // --- Stats ---
  function getStats() {
    const data = load();
    const history = data.exerciseHistory || [];

    const today = new Date().toISOString().split('T')[0];
    const todayExercises = history.filter(h => h.date.startsWith(today));

    const totalCorrect = history.reduce((sum, h) => sum + h.score, 0);
    const totalQuestions = history.reduce((sum, h) => sum + h.total, 0);

    return {
      streakDays: data.streakDays || 0,
      totalExercisesDone: data.totalExercisesDone || 0,
      todayExercises: todayExercises.length,
      averageScore: totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0,
      startDate: data.startDate,
      daysActive: Math.max(1, Math.ceil((new Date() - new Date(data.startDate)) / (1000 * 60 * 60 * 24))),
    };
  }

  // Check if a block is unlocked
  function isBlockUnlocked(blockId) {
    const id = parseInt(blockId);
    if (id === 4) return true; // Vocabulary always unlocked (parallel)
    if (id === 1) return true; // First block always unlocked

    const data = load();

    // Block N is unlocked if block N-1 is completed, or if currentBlock >= N
    if (data.currentBlock >= id) return true;

    // Check previous block completion
    const prevBlock = data.blocks[id - 1];
    return prevBlock && prevBlock.status === 'completed';
  }

  return {
    getData,
    updateData,
    getBlockProgress,
    getTopicProgress,
    saveTopicResult,
    getStats,
    isBlockUnlocked,
    exportData,
    importData,
    resetData,
  };
})();
