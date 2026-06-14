import React, { useState } from 'react';
import { usePractice } from '../context/PracticeContext';
import { generateTopicPool } from '../utils/questionGenerator';
import ModeSelector from '../components/ModeSelector';
import QuestionCard from '../components/QuestionCard';
import StatisticsPanel from '../components/StatisticsPanel';
import styles from './TablesPractice.module.css';

const CubesPractice = () => {
  const { session, startPracticeSession } = usePractice();

  const [config, setConfig] = useState({
    mode: 'random',
    isSpeedMode: false,
    speedTimer: 5,
    maxNumber: '15',
  });

  const [sessionSummary, setSessionSummary] = useState(null);

  const handleStart = () => {
    const pool = generateTopicPool('cubes-practice', config);
    setSessionSummary(null);
    startPracticeSession('cubes-practice', 'Cubes Practice', pool, config);
  };

  const handleSessionEnd = (summary) => {
    setSessionSummary(summary);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Cubes Practice</h2>
        <p>Improve quick arithmetic computation skills by memorizing numbers cubed up to 50.</p>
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
            <h3>1. Cubes Settings</h3>
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label htmlFor="max-cube">Maximum Number (Range: 2 to 50)</label>
                <input
                  id="max-cube"
                  type="number"
                  min="2"
                  max="50"
                  value={config.maxNumber}
                  onChange={(e) => setConfig({ ...config, maxNumber: e.target.value })}
                  className={styles.input}
                  placeholder="e.g. 50"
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

export default CubesPractice;
