import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePractice } from '../context/PracticeContext';
import { getAggregatedMetrics, clearHistory } from '../utils/statistics';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import {
  ArrowDownTrayIcon,
  TrashIcon,
  PrinterIcon,
  FireIcon,
  BookOpenIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/solid';
import styles from './ProgressTracker.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ProgressTracker = () => {
  const { history, streak, bookmarks, toggleBookmark } = usePractice();
  const metrics = getAggregatedMetrics();
  const [revealedAnswers, setRevealedAnswers] = useState({});

  const toggleRevealAnswer = (qText) => {
    setRevealedAnswers(prev => ({
      ...prev,
      [qText]: !prev[qText]
    }));
  };

  // Print/PDF Export handler
  const handlePrint = () => {
    window.print();
  };

  // Export JSON/Data handler
  const handleExportData = () => {
    try {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(history, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `govexam_master_stats_${new Date().toISOString().slice(0, 10)}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    } catch (e) {
      console.error(e);
    }
  };

  // Reset progress history
  const handleClearData = () => {
    if (window.confirm("Are you sure you want to delete all practice history? This action is irreversible.")) {
      clearHistory();
      window.location.reload();
    }
  };

  // Prepare Accuracy Trend Chart (Line)
  const lineChartData = {
    labels: history.map((s, idx) => `Run ${idx + 1}`),
    datasets: [
      {
        label: 'Accuracy (%)',
        data: history.map(s => s.accuracy),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.15)',
        tension: 0.3,
        fill: true,
        pointBackgroundColor: '#2563eb',
        pointHoverRadius: 6,
      }
    ]
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          title: (tooltipItems) => {
            const idx = tooltipItems[0].dataIndex;
            return history[idx]?.topicName || 'Session';
          }
        }
      }
    },
    scales: {
      y: {
        min: 0,
        max: 100,
        ticks: { color: 'var(--text-secondary)' },
        grid: { color: 'var(--border-color)' }
      },
      x: {
        ticks: { color: 'var(--text-secondary)' },
        grid: { color: 'var(--border-color)' }
      }
    }
  };

  // Prepare Topic Performance Chart (Bar)
  const topicsList = Object.keys(metrics.topicStats);
  const barChartData = {
    labels: topicsList.map(t => t.replace('-practice', '').replace('-', ' ').toUpperCase()),
    datasets: [
      {
        label: 'Attempted Questions',
        data: topicsList.map(t => metrics.topicStats[t].total),
        backgroundColor: '#60a5fa',
        borderRadius: 4,
      },
      {
        label: 'Correct Answers',
        data: topicsList.map(t => metrics.topicStats[t].correct),
        backgroundColor: '#10b981',
        borderRadius: 4,
      }
    ]
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: 'var(--text-primary)' }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { color: 'var(--text-secondary)' },
        grid: { color: 'var(--border-color)' }
      },
      x: {
        ticks: { color: 'var(--text-secondary)' },
        grid: { color: 'var(--border-color)' }
      }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h2>Progress Tracker & Performance Reports</h2>
          <p>Analyze your learning curve, strengths, and areas requiring faster mental processing.</p>
        </div>
        
        {/* Export / Reset buttons */}
        <div className={styles.actionRow}>
          <button onClick={handlePrint} className={styles.actionBtn} title="Print / Save PDF">
            <PrinterIcon className={styles.btnIcon} />
            <span>Save PDF</span>
          </button>
          <button onClick={handleExportData} className={styles.actionBtn} title="Export data to JSON file">
            <ArrowDownTrayIcon className={styles.btnIcon} />
            <span>Export Data</span>
          </button>
          <button onClick={handleClearData} className={`${styles.actionBtn} ${styles.dangerBtn}`} title="Reset history">
            <TrashIcon className={styles.btnIcon} />
            <span>Reset History</span>
          </button>
        </div>
      </div>

      {history.length === 0 ? (
        <div className={`${styles.emptyState} glass`}>
          <BookOpenIcon className={styles.emptyIcon} />
          <h3>No practice data recorded yet!</h3>
          <p>Go complete a few practice modules, daily challenges, or mock tests to see your charts populate.</p>
        </div>
      ) : (
        <div className={styles.statsLayout}>
          {/* Top Quick Aggregates */}
          <div className={styles.summaryGrid}>
            <div className={`${styles.sumCard} glass`}>
              <div className={styles.sumHeader}>
                <span>Learning Streak</span>
                <FireIcon className={styles.streakIcon} />
              </div>
              <div className={styles.sumVal}>{streak} Days</div>
            </div>
            
            <div className={`${styles.sumCard} glass`}>
              <div className={styles.sumHeader}>
                <span>Completed Runs</span>
                <BookOpenIcon className={styles.sessionsIcon} />
              </div>
              <div className={styles.sumVal}>{metrics.totalSessions} Sessions</div>
            </div>

            <div className={`${styles.sumCard} glass`}>
              <div className={styles.sumHeader}>
                <span>Attempted</span>
                <span className={styles.badgeLabel}>Total</span>
              </div>
              <div className={styles.sumVal}>{metrics.attemptedQuestions}</div>
            </div>

            <div className={`${styles.sumCard} glass`}>
              <div className={styles.sumHeader}>
                <span>Avg Accuracy</span>
                <span className={styles.badgeLabel} style={{ background: 'var(--success-glow)', color: 'var(--success)' }}>%</span>
              </div>
              <div className={styles.sumVal} style={{ color: 'var(--success)' }}>{metrics.accuracy}%</div>
            </div>
          </div>

          {/* Charts Area */}
          <div className={styles.chartsGrid}>
            <div className={`${styles.chartCard} glass`}>
              <h4>Accuracy Curve Over Sessions</h4>
              <div className={styles.chartWrapper}>
                <Line data={lineChartData} options={lineChartOptions} />
              </div>
            </div>

            <div className={`${styles.chartCard} glass`}>
              <h4>Category Breakdown Performance</h4>
              <div className={styles.chartWrapper}>
                <Bar data={barChartData} options={barChartOptions} />
              </div>
            </div>
          </div>

          {/* Practice History Table */}
          <div className={`${styles.historyCard} glass`}>
            <h4>Recent Practice Sessions</h4>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Date & Time</th>
                    <th>Topic Category</th>
                    <th>Questions Attempted</th>
                    <th>Correct answers</th>
                    <th>Accuracy %</th>
                    <th>Average speed</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {[...history].reverse().slice(0, 10).map((session) => (
                    <tr key={session.id}>
                      <td>{new Date(session.timestamp).toLocaleString()}</td>
                      <td style={{ fontWeight: 600 }}>{session.topicName}</td>
                      <td>{session.attemptedQuestions}</td>
                      <td style={{ color: 'var(--success)', fontWeight: 600 }}>{session.correctAnswers}</td>
                      <td style={{ fontWeight: 700 }}>{session.accuracy}%</td>
                      <td>{session.averageResponseTimeSec}s</td>
                      <td>{Math.floor(session.durationSec / 60)}m {session.durationSec % 60}s</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bookmarked Questions Panel */}
          <div className={`${styles.historyCard} glass`} style={{ marginTop: '1.5rem' }}>
            <div className={styles.bookmarksHeader}>
              <h4>Bookmarked Questions for Revision ({bookmarks.length})</h4>
              {bookmarks.length > 0 && (
                <Link to="/bookmarks-review" className={styles.practiceBookmarksBtn}>
                  <BookOpenIcon style={{ width: '16px', height: '16px' }} />
                  <span>Practice Bookmarks</span>
                </Link>
              )}
            </div>
            
            {bookmarks.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '1.5rem 0' }}>
                No bookmarked questions saved yet. Click the bookmark ribbon on difficult questions during your practice sessions to review them here.
              </p>
            ) : (
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th style={{ width: '20%' }}>Topic Category</th>
                      <th style={{ width: '60%' }}>Question Details</th>
                      <th style={{ width: '20%', textAlign: 'center' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookmarks.map((b) => {
                      const isRevealed = !!revealedAnswers[b.question];
                      return (
                        <tr key={b.question}>
                          <td style={{ fontWeight: 600 }}>{b.topicName}</td>
                          <td>
                            <div className={styles.bookmarkRowDetail}>
                              <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>{b.question}</span>
                              {isRevealed && (
                                <div className={`${styles.revealedAnswer} animate-fade`}>
                                  <label>Answer:</label>
                                  <span>{b.answer}</span>
                                  {b.explanation && (
                                    <p style={{ marginTop: '0.25rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                                      <strong>Explanation:</strong> {b.explanation}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                          </td>
                          <td>
                            <div className={styles.bookmarkActions} style={{ justifyContent: 'center' }}>
                              <button
                                onClick={() => toggleRevealAnswer(b.question)}
                                className={styles.bookmarkActionBtn}
                                title={isRevealed ? "Hide Answer" : "Reveal Answer"}
                                type="button"
                              >
                                {isRevealed ? (
                                  <EyeSlashIcon style={{ width: '16px', height: '16px' }} />
                                ) : (
                                  <EyeIcon style={{ width: '16px', height: '16px' }} />
                                )}
                              </button>
                              <button
                                onClick={() => toggleBookmark(b)}
                                className={`${styles.bookmarkActionBtn} ${styles.removeBtn}`}
                                title="Remove Bookmark"
                                type="button"
                              >
                                <TrashIcon style={{ width: '16px', height: '16px' }} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressTracker;
