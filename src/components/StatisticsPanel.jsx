import React from 'react';
import {
  QuestionMarkCircleIcon,
  CheckCircleIcon,
  XCircleIcon,
  ChartPieIcon,
  ClockIcon,
  BoltIcon
} from '@heroicons/react/24/solid';
import styles from './StatisticsPanel.module.css';

const StatisticsPanel = ({ stats }) => {
  const {
    totalQuestions = 0,
    attemptedQuestions = 0,
    correctAnswers = 0,
    wrongAnswers = 0,
    accuracy = 0,
    averageResponseTimeSec = 0,
    durationSec = 0
  } = stats;

  const formatDuration = (seconds) => {
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const statCards = [
    {
      label: 'Accuracy',
      value: `${accuracy}%`,
      icon: ChartPieIcon,
      color: accuracy >= 80 ? styles.successCard : accuracy >= 50 ? styles.warningCard : styles.errorCard,
    },
    {
      label: 'Correct',
      value: correctAnswers,
      icon: CheckCircleIcon,
      color: styles.successCard,
    },
    {
      label: 'Wrong',
      value: wrongAnswers,
      icon: XCircleIcon,
      color: styles.errorCard,
    },
    {
      label: 'Speed',
      value: `${averageResponseTimeSec}s`,
      icon: BoltIcon,
      color: averageResponseTimeSec > 0 && averageResponseTimeSec <= 4 ? styles.successCard : styles.infoCard,
    },
    {
      label: 'Duration',
      value: formatDuration(durationSec),
      icon: ClockIcon,
      color: styles.infoCard,
    },
    {
      label: 'Attempted',
      value: `${attemptedQuestions}/${totalQuestions}`,
      icon: QuestionMarkCircleIcon,
      color: styles.infoCard,
    }
  ];

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className={`${styles.card} ${card.color}`}>
              <div className={styles.cardHeader}>
                <span className={styles.label}>{card.label}</span>
                <Icon className={styles.icon} />
              </div>
              <div className={styles.value}>{card.value}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StatisticsPanel;
