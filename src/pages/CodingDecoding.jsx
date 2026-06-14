import React, { useState } from 'react';
import { usePractice } from '../context/PracticeContext';
import { generateTopicPool } from '../utils/questionGenerator';
import ModeSelector from '../components/ModeSelector';
import QuestionCard from '../components/QuestionCard';
import StatisticsPanel from '../components/StatisticsPanel';
import styles from './TablesPractice.module.css';

const CodingDecoding = () => {
  const { session, startPracticeSession } = usePractice();

  const [config, setConfig] = useState({
    mode: 'random',
    isSpeedMode: false,
    speedTimer: 5,
    questionCount: '15',
  });

  const [sessionSummary, setSessionSummary] = useState(null);

  const handleStart = () => {
    const pool = generateTopicPool('coding-decoding', config);
    setSessionSummary(null);
    startPracticeSession('coding-decoding', 'Coding Decoding', pool, config);
  };

  const handleSessionEnd = (summary) => {
    setSessionSummary(summary);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Coding Decoding Practice</h2>
        <p>Determine the hidden shift key and decode mirror alphabet patterns.</p>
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
            <h3>1. Coding settings</h3>
            <p className={styles.desc}>
              Practices generated dynamically. Ideal for training alphabet conversions.
            </p>
            <div className={styles.formGrid} style={{ marginTop: '1rem' }}>
              <div className={styles.inputGroup}>
                <label htmlFor="question-count">Number of Questions</label>
                <select
                  id="question-count"
                  value={config.questionCount}
                  onChange={(e) => setConfig({ ...config, questionCount: e.target.value })}
                  className={styles.select}
                >
                  <option value="5">5 Questions</option>
                  <option value="10">10 Questions</option>
                  <option value="15">15 Questions</option>
                  <option value="20">20 Questions</option>
                  <option value="25">25 Questions</option>
                  <option value="30">30 Questions</option>
                </select>
              </div>
            </div>
            <button onClick={handleStart} className={styles.startBtn} style={{ marginTop: '1.5rem' }}>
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

export default CodingDecoding;
