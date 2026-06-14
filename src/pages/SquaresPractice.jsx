import React, { useState } from 'react';
import { usePractice } from '../context/PracticeContext';
import { generateTopicPool } from '../utils/questionGenerator';
import ModeSelector from '../components/ModeSelector';
import QuestionCard from '../components/QuestionCard';
import StatisticsPanel from '../components/StatisticsPanel';
import styles from './TablesPractice.module.css';

const SquaresPractice = () => {
  const { session, startPracticeSession } = usePractice();

  const [config, setConfig] = useState({
    mode: 'random',
    isSpeedMode: false,
    speedTimer: 5,
    maxNumber: '30',
  });

  const [sessionSummary, setSessionSummary] = useState(null);

  const handleStart = () => {
    const pool = generateTopicPool('squares-practice', config);
    setSessionSummary(null);
    startPracticeSession('squares-practice', 'Squares Practice', pool, config);
  };

  const handleSessionEnd = (summary) => {
    setSessionSummary(summary);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Squares Practice</h2>
        <p>Speed up calculation timings by memorizing numbers squared up to 100.</p>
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
            <h2>Practice Session Completed!</h2>
            <p className={styles.completedSub}>Here is a summary of your performance in this session:</p>
            <StatisticsPanel stats={sessionSummary} />
            <div className={styles.completedActions}>
              <button onClick={handleStart} className={styles.restartBtn}>
                Restart Practice Session
              </button>
              <button onClick={() => setSessionSummary(null)} className={styles.changeSettingsBtn}>
                Change Settings
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.configLayout}>
          <div className={`${styles.configCard} glass`}>
            <h3>1. Squares Settings</h3>
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label htmlFor="max-square">Maximum Number (Range: 2 to 100)</label>
                <input
                  id="max-square"
                  type="number"
                  min="2"
                  max="100"
                  value={config.maxNumber}
                  onChange={(e) => setConfig({ ...config, maxNumber: e.target.value })}
                  className={styles.input}
                  placeholder="e.g. 100"
                />
              </div>
            </div>

            <button onClick={handleStart} className={styles.startBtn}>
              Start Practice Session
            </button>
          </div>

          <ModeSelector
            config={config}
            onChange={setConfig}
            isStarted={false}
          />
        </div>
      )}
    </div>
  );
};

export default SquaresPractice;
