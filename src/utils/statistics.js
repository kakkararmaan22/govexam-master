// GovExam Master - Statistics & Local Storage Utilities

const STATS_KEY = 'govexam_stats_history';
const STREAK_KEY = 'govexam_streak_count';
const LAST_PRACTICE_KEY = 'govexam_last_practice_date';
const BOOKMARKS_KEY = 'govexam_bookmarked_questions';
const FAVOURITES_KEY = 'govexam_favourite_topics';

// Structure of a session:
// {
//   id: string (unique)
//   timestamp: Date ISO String
//   topicId: string
//   totalQuestions: number
//   attemptedQuestions: number
//   correctAnswers: number
//   wrongAnswers: number
//   accuracy: number
//   averageResponseTimeSec: number
//   durationSec: number
// }

export const loadHistory = () => {
  try {
    const data = localStorage.getItem(STATS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Failed to load history from LocalStorage", e);
    return [];
  }
};

export const saveSession = (session) => {
  try {
    const history = loadHistory();
    history.push(session);
    localStorage.setItem(STATS_KEY, JSON.stringify(history));
    
    // Update streak counts
    updateStreak();
    
    return history;
  } catch (e) {
    console.error("Failed to save session to LocalStorage", e);
    return [];
  }
};

export const clearHistory = () => {
  try {
    localStorage.removeItem(STATS_KEY);
    return [];
  } catch (e) {
    console.error(e);
    return [];
  }
};

// Streak Calculation Logic
export const updateStreak = () => {
  try {
    const todayStr = new Date().toDateString();
    const lastPracticeStr = localStorage.getItem(LAST_PRACTICE_KEY);
    let streak = parseInt(localStorage.getItem(STREAK_KEY) || '0', 10);

    if (!lastPracticeStr) {
      // First practice ever
      streak = 1;
    } else {
      const today = new Date(todayStr);
      const lastPractice = new Date(lastPracticeStr);
      const diffTime = Math.abs(today - lastPractice);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        // Practiced the next day, increment streak
        streak += 1;
      } else if (diffDays > 1) {
        // Broke the streak, reset to 1
        streak = 1;
      }
      // If diffDays === 0 (practiced today already), leave streak as is
    }

    localStorage.setItem(LAST_PRACTICE_KEY, todayStr);
    localStorage.setItem(STREAK_KEY, streak.toString());
    return streak;
  } catch (e) {
    console.error("Failed to update streak", e);
    return 0;
  }
};

export const getStreak = () => {
  try {
    const streak = parseInt(localStorage.getItem(STREAK_KEY) || '0', 10);
    // Validate if streak is broken (i.e. did not practice yesterday or today)
    const lastPracticeStr = localStorage.getItem(LAST_PRACTICE_KEY);
    if (lastPracticeStr) {
      const today = new Date(new Date().toDateString());
      const lastPractice = new Date(lastPracticeStr);
      const diffTime = Math.abs(today - lastPractice);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays > 1) {
        // Streak is broken, reset to 0
        localStorage.setItem(STREAK_KEY, '0');
        return 0;
      }
    }
    return streak;
  } catch (e) {
    return 0;
  }
};

// Bookmarks Utility
export const getBookmarks = () => {
  try {
    const bookmarks = localStorage.getItem(BOOKMARKS_KEY);
    return bookmarks ? JSON.parse(bookmarks) : [];
  } catch (e) {
    return [];
  }
};

export const addBookmark = (questionObj) => {
  try {
    const bookmarks = getBookmarks();
    // Prevent duplicate bookmarks for the exact same question text
    if (!bookmarks.some(b => b.question === questionObj.question)) {
      bookmarks.push({
        ...questionObj,
        bookmarkedAt: new Date().toISOString()
      });
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    }
    return bookmarks;
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const removeBookmark = (questionText) => {
  try {
    let bookmarks = getBookmarks();
    bookmarks = bookmarks.filter(b => b.question !== questionText);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    return bookmarks;
  } catch (e) {
    console.error(e);
    return [];
  }
};

// Favourites Utility
export const getFavourites = () => {
  try {
    const favs = localStorage.getItem(FAVOURITES_KEY);
    return favs ? JSON.parse(favs) : [];
  } catch (e) {
    return [];
  }
};

export const toggleFavourite = (topicId) => {
  try {
    const favs = getFavourites();
    const index = favs.indexOf(topicId);
    if (index > -1) {
      favs.splice(index, 1);
    } else {
      favs.push(topicId);
    }
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favs));
    return favs;
  } catch (e) {
    console.error(e);
    return [];
  }
};

// Calculate Aggregated Metrics
export const getAggregatedMetrics = () => {
  const history = loadHistory();
  if (history.length === 0) {
    return {
      totalSessions: 0,
      totalQuestions: 0,
      attemptedQuestions: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      accuracy: 0,
      averageResponseTimeSec: 0,
      totalDurationSec: 0,
      topicStats: {}
    };
  }

  let totalQuestions = 0;
  let attemptedQuestions = 0;
  let correctAnswers = 0;
  let wrongAnswers = 0;
  let totalResponseTime = 0;
  let totalDurationSec = 0;
  const topicStats = {};

  history.forEach(session => {
    totalQuestions += session.totalQuestions || 0;
    attemptedQuestions += session.attemptedQuestions || 0;
    correctAnswers += session.correctAnswers || 0;
    wrongAnswers += session.wrongAnswers || 0;
    totalResponseTime += (session.averageResponseTimeSec || 0) * (session.attemptedQuestions || 1);
    totalDurationSec += session.durationSec || 0;

    const topic = session.topicId;
    if (!topicStats[topic]) {
      topicStats[topic] = {
        sessions: 0,
        correct: 0,
        wrong: 0,
        total: 0
      };
    }
    topicStats[topic].sessions += 1;
    topicStats[topic].correct += session.correctAnswers || 0;
    topicStats[topic].wrong += session.wrongAnswers || 0;
    topicStats[topic].total += session.attemptedQuestions || 0;
  });

  const accuracy = attemptedQuestions > 0 ? Math.round((correctAnswers / attemptedQuestions) * 100) : 0;
  const averageResponseTimeSec = attemptedQuestions > 0 ? parseFloat((totalResponseTime / attemptedQuestions).toFixed(2)) : 0;

  return {
    totalSessions: history.length,
    totalQuestions,
    attemptedQuestions,
    correctAnswers,
    wrongAnswers,
    accuracy,
    averageResponseTimeSec,
    totalDurationSec,
    topicStats
  };
};
