import React, { useState, useEffect, useRef } from 'react';
import { usePractice } from '../context/PracticeContext';
import { generateTopicPool, shuffleArray } from '../utils/questionGenerator';
import QuestionCard from '../components/QuestionCard';
import StatisticsPanel from '../components/StatisticsPanel';
import { ClipboardDocumentCheckIcon, ClockIcon, TrophyIcon, ShieldCheckIcon } from '@heroicons/react/24/solid';
import styles from './MockTest.module.css';

const MockTest = () => {
  const { session, startPracticeSession, stopPracticeSession } = usePractice();
  
  const [sessionSummary, setSessionSummary] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0); // overall test countdown timer in seconds
  const [isTestRunning, setIsTestRunning] = useState(false);
  
  const timerRef = useRef(null);

  const handleStartMock = () => {
    // Generate 2 questions from each of the 10 categories -> 20 total questions
    const topics = [
      { id: 'tables', config: { mode: 'random', type: 'mixed', tables: '2-15', startMultiplier: 2, endMultiplier: 10 } },
      { id: 'squares', config: { mode: 'random', maxNumber: 30 } },
      { id: 'cubes', config: { mode: 'random', maxNumber: 15 } },
      { id: 'alphabet-position', config: { type: 'mixed' } },
      { id: 'equidistant-pair', config: { mode: 'random', difficulty: 'medium' } },
      { id: 'number-series', config: { difficulty: 'medium' } },
      { id: 'coding-decoding', config: {} },
      { id: 'blood-relations', config: {} },
      { id: 'direction-sense', config: {} },
      { id: 'ranking-order', config: {} }
    ];

    const pool = [];
    topics.forEach((topic) => {
      // Generate full pool and slice first 2 questions
      const fullPool = generateTopicPool(topic.id, topic.config);
      const qs = fullPool.slice(0, 2);
      pool.push(...qs);
    });

    // Shuffle pool
    const shuffledPool = shuffleArray(pool);

    const config = {
      mode: 'random',
      isSpeedMode: false, // Normal card timer is off; we use global Mock Timer
    };

    setSessionSummary(null);
    setIsTestRunning(true);
    // Mock Test Time Limit: 3 minutes (180 seconds)
    setTimeLeft(180);

    startPracticeSession('mock-test', 'Full Mock Test', shuffledPool, config);
  };

  // Global Countdown timer effect
  useEffect(() => {
    if (session.isActive && isTestRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [session.isActive, isTestRunning, timeLeft]);

  // Handle timeout
  const handleTimeout = () => {
    setIsTestRunning(false);
    const summary = stopPracticeSession();
    setSessionSummary(summary);
  };

  const handleSessionEnd = (summary) => {
    setIsTestRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setSessionSummary(summary);
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Full Mock Test Simulation</h2>
        <p>Test your speed and accuracy in a 3-minute exam with 20 mixed quantitative and logical reasoning questions.</p>
      </div>

      {session.isActive && isTestRunning && (
        <div className={`${styles.timerBanner} glass animate-scale`}>
          <ClockIcon className={styles.clockIcon} />
          <span>Time Left: <strong>{formatTime(timeLeft)}</strong></span>
        </div>
      )}

      {!session.isActive ? (
        <div className={`${styles.mainPanel} glass animate-scale`}>
          <div className={styles.mockOverview}>
            <ClipboardDocumentCheckIcon className={styles.mockIcon} />
            <div className={styles.info}>
              <h3>Mock Test Rules</h3>
              <ul>
                <li>Total Questions: <strong>20</strong> (10 Quant + 10 Reasoning)</li>
                <li>Time Limit: <strong>3 Minutes (180 Seconds)</strong></li>
                <li>Passing Score: <strong>60% (12 correct answers)</strong></li>
              </ul>
              <button onClick={handleStartMock} className={styles.startBtn}>
                Start Mock Test
              </button>
            </div>
          </div>

          {sessionSummary && (
            <div className={styles.scoreCardArea}>
              <div className={styles.scoreHeader}>
                {sessionSummary.accuracy >= 60 ? (
                  <div className={styles.passBadge}>
                    <ShieldCheckIcon className={styles.badgeIcon} />
                    <div>
                      <h4>Result: Passed!</h4>
                      <p>Outstanding performance! You cleared the cut-off score.</p>
                    </div>
                  </div>
                ) : (
                  <div className={styles.failBadge}>
                    <TrophyIcon className={styles.badgeIcon} />
                    <div>
                      <h4>Result: Failed</h4>
                      <p>Under the 60% passing mark. Keep practicing to boost your speed.</p>
                    </div>
                  </div>
                )}
              </div>
              <StatisticsPanel stats={sessionSummary} />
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

export default MockTest;
