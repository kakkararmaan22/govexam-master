import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePractice } from '../context/PracticeContext';
import { shuffleArray } from '../utils/questionGenerator';
import QuestionCard from '../components/QuestionCard';
import StatisticsPanel from '../components/StatisticsPanel';
import styles from './TablesPractice.module.css'; // Reuse container/practice styling

const BookmarksReview = () => {
  const { session, startPracticeSession, bookmarks } = usePractice();
  const navigate = useNavigate();
  
  const [sessionSummary, setSessionSummary] = useState(null);
  const [config] = useState({
    mode: 'random',
    isSpeedMode: false,
    speedTimer: 5
  });

  const handleStart = () => {
    if (bookmarks.length === 0) return;
    
    // Shuffle the bookmarks using Fisher-Yates
    const pool = shuffleArray(bookmarks);
    setSessionSummary(null);
    startPracticeSession('bookmarks-review', 'Bookmarks Review', pool, config);
  };

  // Auto-start when entering page if a session is not already active
  useEffect(() => {
    if (!session.isActive && !sessionSummary && bookmarks.length > 0) {
      handleStart();
    }
  }, [bookmarks, session.isActive, sessionSummary]);

  const handleSessionEnd = (summary) => {
    setSessionSummary(summary);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Bookmarked Questions Review</h2>
        <p>Revise and practice only your saved questions to master difficult concepts.</p>
      </div>

      {session.isActive ? (
        <div className={styles.practiceLayout}>
          <div className={styles.cardArea}>
            <QuestionCard onSessionEnd={handleSessionEnd} />
          </div>
        </div>
      ) : sessionSummary ? (
        <div className={`${styles.completedLayout} animate-scale`}>
          <div className={`${styles.completedCard} glass`}>
            <h2>Bookmarks Review Completed!</h2>
            <p className={styles.completedSub}>Here is a summary of your performance in this session:</p>
            <StatisticsPanel stats={sessionSummary} />
            <div className={styles.completedActions}>
              <button onClick={handleStart} className={styles.restartBtn}>
                Practice Shuffled Again
              </button>
              <button onClick={() => navigate('/progress-tracker')} className={styles.changeSettingsBtn}>
                Manage Bookmarks
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className={`${styles.completedLayout} animate-scale`}>
          <div className={`${styles.completedCard} glass`} style={{ textAlign: 'center', padding: '2.5rem' }}>
            <h3>No Saved Bookmarks</h3>
            <p style={{ margin: '1rem 0 2rem 0', color: 'var(--text-secondary)' }}>
              You haven't bookmarked any questions yet. Bookmark challenging questions during your practice sessions to see them here.
            </p>
            <button onClick={() => navigate('/')} className={styles.startBtn}>
              Go to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookmarksReview;
