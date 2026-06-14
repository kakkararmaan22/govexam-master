import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  loadHistory, 
  saveSession, 
  getStreak, 
  getBookmarks, 
  addBookmark as addBookmarkUtil, 
  removeBookmark as removeBookmarkUtil,
  getFavourites,
  toggleFavourite as toggleFavouriteUtil
} from '../utils/statistics';

const PracticeContext = createContext();

export const usePractice = () => useContext(PracticeContext);

export const PracticeProvider = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('govexam_theme');
    return saved || 'dark'; // Default to modern dark mode
  });

  // History and User details
  const [history, setHistory] = useState([]);
  const [streak, setStreak] = useState(0);
  const [bookmarks, setBookmarks] = useState([]);
  const [favourites, setFavourites] = useState([]);

  // Active Practice Session State
  const [session, setSession] = useState({
    isActive: false,
    topicId: '',
    topicName: '',
    questions: [],
    currentIndex: 0,
    answers: {}, // { index: { answerText: string, isCorrect: boolean, responseTimeMs: number } }
    startTime: null,
    endTime: null,
    mode: 'sequential', // sequential, random
    isSpeedMode: false,
    speedTimer: 5, // 3, 5, 10, 15 seconds
  });

  // Load initial data
  useEffect(() => {
    setHistory(loadHistory());
    setStreak(getStreak());
    setBookmarks(getBookmarks());
    setFavourites(getFavourites());

    // Apply theme class
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Toggle Theme
  const toggleTheme = () => {
    setTheme(prev => {
      const nextTheme = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('govexam_theme', nextTheme);
      return nextTheme;
    });
  };

  // Bookmark actions
  const toggleBookmark = (questionObj) => {
    const isBookmarked = bookmarks.some(b => b.question === questionObj.question);
    let updated;
    if (isBookmarked) {
      updated = removeBookmarkUtil(questionObj.question);
    } else {
      updated = addBookmarkUtil(questionObj);
    }
    setBookmarks(updated);
  };

  // Favourites actions
  const toggleFavTopic = (topicId) => {
    const updated = toggleFavouriteUtil(topicId);
    setFavourites(updated);
  };

  // Start Session
  const startPracticeSession = (topicId, topicName, questionsList, config) => {
    setSession({
      isActive: true,
      topicId,
      topicName,
      questions: questionsList,
      currentIndex: 0,
      answers: {},
      startTime: Date.now(),
      endTime: null,
      mode: config.mode || 'sequential',
      isSpeedMode: config.isSpeedMode || false,
      speedTimer: config.speedTimer || 5
    });
  };

  // Submit Answer for current question
  const submitSessionAnswer = (index, answerText, responseTimeMs) => {
    const currentQuestion = session.questions[index];
    if (!currentQuestion) return;

    // Check correctness: standard strip whitespace & lower case
    const cleanAnswer = (str) => str.toString().trim().toLowerCase().replace(/\s+/g, ' ');
    const checkCorrect = () => {
      const uAns = cleanAnswer(answerText);
      const cAns = cleanAnswer(currentQuestion.answer);
      
      // Direct comparison
      if (uAns === cAns) return true;

      // Numerical matching
      if (!isNaN(uAns) && !isNaN(cAns) && parseFloat(uAns) === parseFloat(cAns)) return true;

      // Check synonyms (for blood relations/directions/midpoint)
      if (currentQuestion.synonyms && currentQuestion.synonyms.some(s => cleanAnswer(s) === uAns)) {
        return true;
      }
      
      return false;
    };

    const isCorrect = checkCorrect();

    setSession(prev => {
      const updatedAnswers = {
        ...prev.answers,
        [index]: {
          answerText,
          isCorrect,
          responseTimeMs
        }
      };

      return {
        ...prev,
        answers: updatedAnswers
      };
    });

    // Automatically unsave bookmark if it's the bookmarks review session
    if (session.topicId === 'bookmarks-review') {
      const updated = removeBookmarkUtil(currentQuestion.question);
      setBookmarks(updated);
    }

    return isCorrect;
  };

  // Save/Complete active session
  const stopPracticeSession = () => {
    if (!session.isActive) return null;

    const endTime = Date.now();
    const durationSec = Math.round((endTime - session.startTime) / 1000);
    const attemptedCount = Object.keys(session.answers).length;
    
    let correctCount = 0;
    let totalResponseTimeMs = 0;
    Object.values(session.answers).forEach(ans => {
      if (ans.isCorrect) correctCount++;
      totalResponseTimeMs += ans.responseTimeMs || 0;
    });

    const wrongCount = attemptedCount - correctCount;
    const accuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;
    const avgResponseTimeSec = attemptedCount > 0 ? parseFloat(((totalResponseTimeMs / attemptedCount) / 1000).toFixed(2)) : 0;

    const sessionSummary = {
      id: `session-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      topicId: session.topicId,
      topicName: session.topicName,
      totalQuestions: session.questions.length,
      attemptedQuestions: attemptedCount,
      correctAnswers: correctCount,
      wrongAnswers: wrongCount,
      accuracy,
      averageResponseTimeSec: avgResponseTimeSec,
      durationSec
    };

    // Save to LocalStorage if user attempted at least one question
    if (attemptedCount > 0) {
      const updatedHistory = saveSession(sessionSummary);
      setHistory(updatedHistory);
      setStreak(getStreak());
    }

    setSession(prev => ({
      ...prev,
      isActive: false,
      endTime
    }));

    return sessionSummary;
  };

  // Reset Session (discard progress)
  const resetPracticeSession = () => {
    setSession(prev => ({
      ...prev,
      answers: {},
      currentIndex: 0,
      startTime: Date.now(),
      endTime: null
    }));
  };

  // Navigate active session
  const nextQuestion = () => {
    setSession(prev => {
      if (prev.currentIndex < prev.questions.length - 1) {
        return { ...prev, currentIndex: prev.currentIndex + 1 };
      }
      return prev;
    });
  };

  const prevQuestion = () => {
    setSession(prev => {
      if (prev.currentIndex > 0) {
        return { ...prev, currentIndex: prev.currentIndex - 1 };
      }
      return prev;
    });
  };

  return (
    <PracticeContext.Provider value={{
      theme,
      toggleTheme,
      history,
      streak,
      bookmarks,
      favourites,
      toggleBookmark,
      toggleFavTopic,
      session,
      setSession,
      startPracticeSession,
      submitSessionAnswer,
      stopPracticeSession,
      resetPracticeSession,
      nextQuestion,
      prevQuestion
    }}>
      {children}
    </PracticeContext.Provider>
  );
};

