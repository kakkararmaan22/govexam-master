import React from 'react';
import { usePractice } from '../context/PracticeContext';
import { SunIcon, MoonIcon, FireIcon, BookmarkIcon } from '@heroicons/react/24/solid';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { theme, toggleTheme, streak, bookmarks } = usePractice();

  return (
    <header className={styles.navbar}>
      <div className={styles.brand}>
        <div className={styles.logoBadge}>G</div>
        <div className={styles.logoText}>
          <h1>GovExam Master</h1>
          <span>SSC & Banking Practice Platform</span>
        </div>
      </div>

      <div className={styles.actions}>
        {/* Streak indicator */}
        <div className={styles.streak} title="Your Daily Practice Streak">
          <FireIcon className={`${styles.streakIcon} ${streak > 0 ? styles.activeStreak : ''}`} />
          <span className={styles.streakCount}>{streak} Days</span>
        </div>

        {/* Bookmarks count */}
        <div className={styles.bookmarksIndicator} title={`${bookmarks.length} Bookmarked Questions`}>
          <BookmarkIcon className={styles.bookmarkIcon} />
          <span className={styles.badge}>{bookmarks.length}</span>
        </div>

        {/* Theme Toggle Button */}
        <button 
          onClick={toggleTheme} 
          className={styles.themeToggle} 
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            <SunIcon className={styles.icon} />
          ) : (
            <MoonIcon className={styles.icon} />
          )}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
