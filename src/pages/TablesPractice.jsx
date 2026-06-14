import React, { useState } from 'react';
import { usePractice } from '../context/PracticeContext';
import { generateTopicPool } from '../utils/questionGenerator';
import ModeSelector from '../components/ModeSelector';
import QuestionCard from '../components/QuestionCard';
import StatisticsPanel from '../components/StatisticsPanel';
import styles from './TablesPractice.module.css';

const TablesPractice = () => {
  const { session, startPracticeSession } = usePractice();
  
  // Configuration states
  const [config, setConfig] = useState({
    mode: 'sequential',
    isSpeedMode: false,
    speedTimer: 5,
    
    // Topic-specific configurations
    tableSelectionType: 'single', // single, multiple, range
    singleTable: '17',
    multipleTables: '13,17,19',
    tableRange: '2-10',
    multiplierStart: '2',
    multiplierEnd: '20',
    type: 'direct', // direct, missing, reverse, mixed
  });

  const [sessionSummary, setSessionSummary] = useState(null);

  const handleStart = () => {
    // Generate questions pool
    const pool = [];
    const tableType = config.tableSelectionType;
    let tablesList = [];
    
    if (tableType === 'single') {
      tablesList = [parseInt(config.singleTable, 10) || 17];
    } else if (tableType === 'multiple') {
      tablesList = config.multipleTables.split(',').map(n => parseInt(n.trim(), 10)).filter(n => !isNaN(n));
    } else {
      const [start, end] = config.tableRange.split('-').map(n => parseInt(n.trim(), 10));
      if (!isNaN(start) && !isNaN(end)) {
        for (let i = start; i <= end; i++) {
          tablesList.push(i);
        }
      } else {
        tablesList = [2, 3, 4, 5];
      }
    }

    const startMult = parseInt(config.multiplierStart, 10) || 2;
    const endMult = parseInt(config.multiplierEnd, 10) || 20;

    const fullConfig = {
      ...config,
      tables: tablesList,
      startMultiplier: startMult,
      endMultiplier: endMult
    };

    const questionsPool = generateTopicPool('tables-practice', fullConfig);
    setSessionSummary(null);
    startPracticeSession('tables-practice', 'Tables Practice', questionsPool, config);
  };

  const handleSessionEnd = (summary) => {
    setSessionSummary(summary);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Tables Practice</h2>
        <p>Enhance your mental calculations for Banking & SSC exams by practicing tables.</p>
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
            <h3>1. Table Configurations</h3>
            <div className={styles.formGrid}>
              {/* Table selection mode */}
              <div className={styles.inputGroup}>
                <label>Selection Mode</label>
                <select
                  value={config.tableSelectionType}
                  onChange={(e) => setConfig({ ...config, tableSelectionType: e.target.value })}
                  className={styles.select}
                >
                  <option value="single">Single Table</option>
                  <option value="multiple">Multiple Tables</option>
                  <option value="range">Range of Tables</option>
                </select>
              </div>

              {/* Dynamic Table Input */}
              {config.tableSelectionType === 'single' && (
                <div className={styles.inputGroup}>
                  <label htmlFor="single-table">Enter Table Number</label>
                  <input
                    id="single-table"
                    type="number"
                    value={config.singleTable}
                    onChange={(e) => setConfig({ ...config, singleTable: e.target.value })}
                    className={styles.input}
                    placeholder="e.g. 17"
                  />
                </div>
              )}

              {config.tableSelectionType === 'multiple' && (
                <div className={styles.inputGroup}>
                  <label htmlFor="multi-table">Enter Tables (Comma separated)</label>
                  <input
                    id="multi-table"
                    type="text"
                    value={config.multipleTables}
                    onChange={(e) => setConfig({ ...config, multipleTables: e.target.value })}
                    className={styles.input}
                    placeholder="e.g. 13, 17, 19"
                  />
                </div>
              )}

              {config.tableSelectionType === 'range' && (
                <div className={styles.inputGroup}>
                  <label htmlFor="range-table">Enter Table Range</label>
                  <input
                    id="range-table"
                    type="text"
                    value={config.tableRange}
                    onChange={(e) => setConfig({ ...config, tableRange: e.target.value })}
                    className={styles.input}
                    placeholder="e.g. 2-20"
                  />
                </div>
              )}

              {/* Multiplier inputs */}
              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label htmlFor="start-mult">Start Multiplier</label>
                  <input
                    id="start-mult"
                    type="number"
                    value={config.multiplierStart}
                    onChange={(e) => setConfig({ ...config, multiplierStart: e.target.value })}
                    className={styles.input}
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="end-mult">End Multiplier</label>
                  <input
                    id="end-mult"
                    type="number"
                    value={config.multiplierEnd}
                    onChange={(e) => setConfig({ ...config, multiplierEnd: e.target.value })}
                    className={styles.input}
                  />
                </div>
              </div>

              {/* Question Sub-Type */}
              <div className={styles.inputGroup}>
                <label>Question Type</label>
                <select
                  value={config.type}
                  onChange={(e) => setConfig({ ...config, type: e.target.value })}
                  className={styles.select}
                >
                  <option value="direct">Direct Multiplication (17 × 8 = ?)</option>
                  <option value="missing">Missing Multiplier (17 × ? = 136)</option>
                  <option value="reverse">Reverse Division (136 ÷ 17 = ?)</option>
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

export default TablesPractice;
