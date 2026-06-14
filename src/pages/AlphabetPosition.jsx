import React, { useState } from 'react';
import { usePractice } from '../context/PracticeContext';
import { generateTopicPool } from '../utils/questionGenerator';
import ModeSelector from '../components/ModeSelector';
import QuestionCard from '../components/QuestionCard';
import StatisticsPanel from '../components/StatisticsPanel';
import styles from './TablesPractice.module.css';

const AlphabetPosition = () => {
  const { session, startPracticeSession } = usePractice();

  const [config, setConfig] = useState({
    mode: 'random',
    isSpeedMode: false,
    speedTimer: 5,
    type: 'mixed',
  });

  const [sessionSummary, setSessionSummary] = useState(null);

  const handleStart = () => {
    const pool = generateTopicPool('alphabet-position', config);
    setSessionSummary(null);
    startPracticeSession('alphabet-position', 'Alphabet Position', pool, config);
  };

  const handleSessionEnd = (summary) => {
    setSessionSummary(summary);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Alphabet Position Practice</h2>
        <p>Speed up alphabetical coding reasoning by memorizing A to Z letters and their position indexes.</p>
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
            <h3>1. Alphabet Settings</h3>
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label>Reasoning Type</label>
                <select
                  value={config.type}
                  onChange={(e) => setConfig({ ...config, type: e.target.value })}
                  className={styles.select}
                >
                  <option value="left">Position From Left (e.g., G = 7)</option>
                  <option value="right">Position From Right (e.g., G from right = 20)</option>
                  <option value="reverse">Reverse Letter (e.g., 14th position = N)</option>
                  <option value="mixed">Mixed Types</option>
                </select>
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

export default AlphabetPosition;
