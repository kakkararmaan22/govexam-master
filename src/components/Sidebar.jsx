import React from 'react';
import { NavLink } from 'react-router-dom';
import { usePractice } from '../context/PracticeContext';
import {
  HomeIcon,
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
  ClipboardDocumentCheckIcon,
  HeartIcon
} from '@heroicons/react/24/outline';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  const { favourites } = usePractice();

  const navigationItems = [
    { name: 'Dashboard', path: '/', icon: HomeIcon },
    { name: 'Tables Practice', path: '/tables-practice', icon: TableCellsIcon, topicId: 'tables-practice' },
    { name: 'Squares Practice', path: '/squares-practice', icon: Square3Stack3DIcon, topicId: 'squares-practice' },
    { name: 'Cubes Practice', path: '/cubes-practice', icon: CubeIcon, topicId: 'cubes-practice' },
    { name: 'Alphabet Position', path: '/alphabet-position', icon: AcademicCapIcon, topicId: 'alphabet-position' },
    { name: 'Equidistant Pair', path: '/equidistant-pair', icon: ArrowsRightLeftIcon, topicId: 'equidistant-pair' },
    { name: 'Number Series', path: '/number-series', icon: ChevronDoubleRightIcon, topicId: 'number-series' },
    { name: 'Coding Decoding', path: '/coding-decoding', icon: CodeBracketIcon, topicId: 'coding-decoding' },
    { name: 'Blood Relations', path: '/blood-relations', icon: UsersIcon, topicId: 'blood-relations' },
    { name: 'Direction Sense', path: '/direction-sense', icon: MapIcon, topicId: 'direction-sense' },
    { name: 'Ranking & Order', path: '/ranking-order', icon: QueueListIcon, topicId: 'ranking-order' },
    { name: 'Progress Tracker', path: '/progress-tracker', icon: ChartBarIcon },
    { name: 'Daily Challenge', path: '/daily-challenge', icon: CalendarDaysIcon },
    { name: 'Mock Test', path: '/mock-test', icon: ClipboardDocumentCheckIcon }
  ];

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        <div className={styles.sectionTitle}>Main Modules</div>
        <ul className={styles.navList}>
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isFav = item.topicId && favourites.includes(item.topicId);
            
            return (
              <li key={item.name} className={styles.navItem}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.active : ''}`
                  }
                >
                  <IconComponent className={styles.navIcon} />
                  <span className={styles.navText}>{item.name}</span>
                  {isFav && (
                    <HeartIcon className={styles.favBadge} />
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className={styles.sidebarFooter}>
        <p>© 2026 GovExam Master</p>
        <span>Prepare. Practice. Prevail.</span>
      </div>
    </aside>
  );
};

export default Sidebar;
