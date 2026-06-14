import React from 'react';
import { Link } from 'react-router-dom';
import { usePractice } from '../context/PracticeContext';
import { getAggregatedMetrics } from '../utils/statistics';
import {
  TableCellsIcon,
  Square3Stack3DIcon,
  CubeIcon,
  AcademicCapIcon,
  ArrowsRightLeftIcon,
  ChevronDoubleRightIcon,
  CodeBracketIcon,
  UsersIcon,
  MapIcon,
  QueueListIcon,
  ChartBarIcon,
  CalendarDaysIcon,
  HeartIcon,
  ClipboardDocumentCheckIcon,
  FireIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const { streak, favourites, toggleFavTopic } = usePractice();
  const metrics = getAggregatedMetrics();

  const cards = [
    {
      id: 'tables-practice',
      title: 'Tables Practice',
      desc: 'Master multiplication, division, and missing multipliers from 2 to 100.',
      path: '/tables-practice',
      icon: TableCellsIcon,
      color: styles.tablesColor
    },
    {
      id: 'squares-practice',
      title: 'Squares Practice',
      desc: 'Boost mental calculations by memorizing squares up to 100.',
      path: '/squares-practice',
      icon: Square3Stack3DIcon,
      color: styles.squaresColor
    },
    {
      id: 'cubes-practice',
      title: 'Cubes Practice',
      desc: 'Improve quick calculation capacities with cubes up to 50.',
      path: '/cubes-practice',
      icon: CubeIcon,
      color: styles.cubesColor
    },
    {
      id: 'alphabet-position',
      title: 'Alphabet Position',
      desc: 'Learn A-Z indices from left, right, and opposite reverse indexes.',
      path: '/alphabet-position',
      icon: AcademicCapIcon,
      color: styles.alphabetColor
    },
    {
      id: 'equidistant-pair',
      title: 'Equidistant Pair',
      desc: 'Find missing midpoints and equal character offsets under time limits.',
      path: '/equidistant-pair',
      icon: ArrowsRightLeftIcon,
      color: styles.equidistantColor
    },
    {
      id: 'number-series',
      title: 'Number Series',
      desc: 'Crack arithmetic, geometric, square/cube, and Fibonacci sequences.',
      path: '/number-series',
      icon: ChevronDoubleRightIcon,
      color: styles.seriesColor
    },
    {
      id: 'coding-decoding',
      title: 'Coding Decoding',
      desc: 'Decode word shifting and alphabetical mirror key patterns.',
      path: '/coding-decoding',
      icon: CodeBracketIcon,
      color: styles.codingColor
    },
    {
      id: 'blood-relations',
      title: 'Blood Relations',
      desc: 'Trace maternal, paternal, and sibling tree hierarchies logically.',
      path: '/blood-relations',
      icon: UsersIcon,
      color: styles.relationsColor
    },
    {
      id: 'direction-sense',
      title: 'Direction Sense',
      desc: 'Analyze walking path vectors, relative displacement, and facings.',
      path: '/direction-sense',
      icon: MapIcon,
      color: styles.directionColor
    },
    {
      id: 'ranking-order',
      title: 'Ranking & Order',
      desc: 'Calculate row positioning, heights comparison, and class ranks.',
      path: '/ranking-order',
      icon: QueueListIcon,
      color: styles.rankingColor
    },
    {
      id: 'progress-tracker',
      title: 'Progress Tracker',
      desc: 'View analytical reports, accuracy graphs, and history trends.',
      path: '/progress-tracker',
      icon: ChartBarIcon,
      color: styles.trackerColor
    },
    {
      id: 'daily-challenge',
      title: 'Daily Challenge',
      desc: 'Practice a fresh, curated set of 5 mixed questions every day.',
      path: '/daily-challenge',
      icon: CalendarDaysIcon,
      color: styles.challengeColor
    }
  ];

  const handleFavoriteClick = (e, cardId) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavTopic(cardId);
  };

  return (
    <div className={styles.container}>
      {/* Banner / Overview */}
      <div className={`${styles.banner} glass`}>
        <div className={styles.bannerInfo}>
          <h2>Welcome to GovExam Master</h2>
          <p>
            An interactive practice platform to prepare for Banking, SSC, Railways, and Defence competitive exams.
          </p>
          <div className={styles.streakIndicator}>
            <FireIcon className={styles.fireIcon} />
            <span>Active Streak: <strong>{streak} Days</strong></span>
          </div>
        </div>
        <div className={styles.quickStats}>
          <div className={styles.statBox}>
            <span className={styles.statLabel}>Total Answered</span>
            <span className={styles.statVal}>{metrics.attemptedQuestions}</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statLabel}>Correct Answers</span>
            <span className={styles.statVal} style={{ color: 'var(--success)' }}>
              {metrics.correctAnswers}
            </span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statLabel}>Avg Accuracy</span>
            <span className={styles.statVal} style={{ color: 'var(--primary)' }}>
              {metrics.accuracy}%
            </span>
          </div>
        </div>
      </div>

      <div className={styles.sectionHeader}>
        <h3>Practice Modules & Dashboards</h3>
        <p>Pick a topic to start an interactive practice session</p>
      </div>

      {/* Grid of Cards */}
      <div className={styles.grid}>
        {cards.map((card) => {
          const Icon = card.icon;
          const isFav = favourites.includes(card.id);

          return (
            <div key={card.id} className={`${styles.card} glass`}>
              <Link to={card.path} className={styles.cardLink}>
                <div className={`${styles.cardIconBox} ${card.color}`}>
                  <Icon className={styles.cardIcon} />
                </div>
                
                {/* Favorite Button */}
                {card.id !== 'progress-tracker' && card.id !== 'daily-challenge' && (
                  <button
                    onClick={(e) => handleFavoriteClick(e, card.id)}
                    className={`${styles.favBtn} ${isFav ? styles.isFav : ''}`}
                    title={isFav ? "Remove from Favorites" : "Add to Favorites"}
                    type="button"
                  >
                    {isFav ? <HeartIconSolid className={styles.heartIcon} /> : <HeartIcon className={styles.heartIcon} />}
                  </button>
                )}

                <div className={styles.cardContent}>
                  <h4>{card.title}</h4>
                  <p>{card.desc}</p>
                </div>
                
                <div className={styles.cardFooter}>
                  <span>Start Practice</span>
                  <ChevronDoubleRightIcon className={styles.arrowIcon} />
                </div>
              </Link>
            </div>
          );
        })}

        {/* Mock Test Card (Separate layout / Callout) */}
        <div className={`${styles.mockTestCard} glass`}>
          <Link to="/mock-test" className={styles.mockLink}>
            <div className={styles.mockInfo}>
              <ClipboardDocumentCheckIcon className={styles.mockIcon} />
              <div>
                <h4>Full Mock Test Mode</h4>
                <p>Simulate a real-time exam with 20 mixed practice questions from all reasoning & math pools.</p>
              </div>
            </div>
            <button className={styles.mockStartBtn}>Start Full Mock</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
