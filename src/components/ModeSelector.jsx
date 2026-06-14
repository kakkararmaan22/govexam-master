import React from 'react';
import {
  ListBulletIcon,
  SparklesIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import styles from './ModeSelector.module.css';

const ModeSelector = ({ config, onChange, isStarted }) => {
  const {
    mode = 'sequential',
    isSpeedMode = false,
    speedTimer = 5
  } = config;

  const handleUpdate = (key, value) => {
    if (isStarted) return; // Disable changes during active practice
    onChange({ ...config, [key]: value });
  };

  return (
    <div className={`${styles.selectorPanel} glass`}>
      <div className={styles.sectionTitle}>
        <h4>Configure Practice Settings</h4>
        {isStarted && <span className={styles.startedWarning}>Settings locked during session</span>}
      </div>

      <div className={styles.grid}>
        {/* Practice Mode */}
        <div className={styles.group}>
          <label className={styles.groupLabel}>Practice Mode</label>
          <div className={styles.btnRow}>
            <button
              onClick={() => handleUpdate('mode', 'sequential')}
              className={`${styles.modeBtn} ${mode === 'sequential' ? styles.active : ''} ${isStarted ? styles.disabled : ''}`}
              disabled={isStarted}
              type="button"
            >
              <ListBulletIcon className={styles.icon} />
              <span>Sequential</span>
            </button>
            <button
              onClick={() => handleUpdate('mode', 'random')}
              className={`${styles.modeBtn} ${mode === 'random' ? styles.active : ''} ${isStarted ? styles.disabled : ''}`}
              disabled={isStarted}
              type="button"
            >
              <SparklesIcon className={styles.icon} />
              <span>Random</span>
            </button>
          </div>
        </div>

        {/* Speed Practice Mode */}
        <div className={styles.group}>
          <label className={styles.groupLabel}>Speed Practice Mode</label>
          <div className={styles.speedConfig}>
            <button
              onClick={() => handleUpdate('isSpeedMode', !isSpeedMode)}
              className={`${styles.modeBtn} ${isSpeedMode ? styles.active : ''} ${isStarted ? styles.disabled : ''}`}
              disabled={isStarted}
              type="button"
            >
              <ClockIcon className={styles.icon} />
              <span>{isSpeedMode ? 'Timer: ON' : 'Timer: OFF'}</span>
            </button>

            {isSpeedMode && (
              <select
                value={speedTimer}
                onChange={(e) => handleUpdate('speedTimer', parseInt(e.target.value, 10))}
                className={styles.select}
                disabled={isStarted}
                aria-label="Select Timer Seconds"
              >
                <option value={3}>3 Seconds</option>
                <option value={5}>5 Seconds</option>
                <option value={10}>10 Seconds</option>
                <option value={15}>15 Seconds</option>
              </select>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModeSelector;
