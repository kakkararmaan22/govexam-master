import React, { useState, useEffect } from 'react';
import { usePractice } from '../context/PracticeContext';
import { generateDailyChallenge } from '../utils/questionGenerator';
import QuestionCard from '../components/QuestionCard';
import StatisticsPanel from '../components/StatisticsPanel';
import { FireIcon, StarIcon, CheckCircleIcon } from '@heroicons/react/24/solid';
import styles from './DailyChallenge.module.css';

const DailyChallenge = () => {
  const { session, startPracticeSession, streak } = usePractice();
  const [completedToday, setCompletedToday] = useState(false);
  const [sessionSummary, setSessionSummary] = useState(null);

  useEffect(() => {
    // Check if daily challenge was already completed today
    const lastChallengeDate = localStorage.getItem('govexam_last_daily_challenge_date');
    const today = new Date().toDateString();
    if (lastChallengeDate === today) {
      setCompletedToday(true);
    }
  }, [session.isActive]);

  const handleStartChallenge = () => {
    const questions = generateDailyChallenge();
    const config = {
      mode: 'random',
      isSpeedMode: false
    };
    
    setSessionSummary(null);
    startPracticeSession('daily-challenge', 'Daily Challenge', questions, config);
  };

  const handleSessionEnd = (summary) => {
    setSessionSummary(summary);
    
    // Set daily challenge completion date
    const today = new Date().toDateString();
    localStorage.setItem('govexam_last_daily_challenge_date', today);
    setCompletedToday(true);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Daily Practice Challenge</h2>
        <p>Complete your daily mixed questions set to maintain your learning streak!</p>
      </div>

      {!session.isActive ? (
        <div className={`${styles.mainPanel} glass animate-scale`}>
          <div className={styles.streakStatus}>
            <div className={styles.streakCircle}>
              <FireIcon className={styles.fireIcon} />
              <div className={styles.streakNum}>{streak}</div>
              <div className={styles.streakLabel}>Day Streak</div>
            </div>

            <div className={styles.statusDetails}>
              {completedToday ? (
                <div className={styles.successStatus}>
                  <CheckCircleIcon className={styles.checkIcon} />
                  <h3>Today's Challenge Completed!</h3>
                  <p>Amazing job! You have secured your streak. Come back tomorrow for a new set of questions.</p>
                </div>
              ) : (
                <div className={styles.pendingStatus}>
                  <StarIcon className={styles.starIcon} />
                  <h3>Daily Challenge Available</h3>
                  <p>
                    Solve 5 random conceptual questions spanning tables, alphabetical mappings, logic puzzles, coding, and number patterns.
                  </p>
                  <button onClick={handleStartChallenge} className={styles.startBtn}>
                    Start Challenge
                  </button>
                </div>
              )}
            </div>
          </div>

          {sessionSummary && (
            <div className={styles.summaryArea}>
              <h3>Daily Challenge Results</h3>
              <StatisticsPanel stats={sessionSummary} />
              <div className={styles.rewardText}>
                🔥 Streak maintained! You earned +50 XP and +1 Day Streak!
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className={styles.practiceLayout}>
          <div className={styles.cardArea}>
            <QuestionCard onSessionEnd={handleSessionEnd} />
          </div>
          
        </div>
      )}
    </div>
  );
};

export default DailyChallenge;
