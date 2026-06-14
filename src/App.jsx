import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { PracticeProvider, usePractice } from './context/PracticeContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Pages
import Dashboard from './pages/Dashboard';
import TablesPractice from './pages/TablesPractice';
import SquaresPractice from './pages/SquaresPractice';
import CubesPractice from './pages/CubesPractice';
import AlphabetPosition from './pages/AlphabetPosition';
import EquidistantPair from './pages/EquidistantPair';
import NumberSeries from './pages/NumberSeries';
import CodingDecoding from './pages/CodingDecoding';
import BloodRelations from './pages/BloodRelations';
import DirectionSense from './pages/DirectionSense';
import RankingOrder from './pages/RankingOrder';
import ProgressTracker from './pages/ProgressTracker';
import DailyChallenge from './pages/DailyChallenge';
import MockTest from './pages/MockTest';
import BookmarksReview from './pages/BookmarksReview';

import './App.css';

function AppContent() {
  const location = useLocation();
  const { session, stopPracticeSession } = usePractice();

  // Route change listener to end active sessions of mismatched topics
  useEffect(() => {
    if (session.isActive) {
      const path = location.pathname;
      const topicPathMap = {
        '/tables-practice': 'tables-practice',
        '/squares-practice': 'squares-practice',
        '/cubes-practice': 'cubes-practice',
        '/alphabet-position': 'alphabet-position',
        '/equidistant-pair': 'equidistant-pair',
        '/number-series': 'number-series',
        '/coding-decoding': 'coding-decoding',
        '/blood-relations': 'blood-relations',
        '/direction-sense': 'direction-sense',
        '/ranking-order': 'ranking-order',
        '/daily-challenge': 'daily-challenge',
        '/mock-test': 'mock-test',
        '/bookmarks-review': 'bookmarks-review'
      };

      const expectedTopicId = topicPathMap[path];
      if (session.topicId !== expectedTopicId) {
        stopPracticeSession();
      }
    }
  }, [location.pathname, session.isActive, session.topicId, stopPracticeSession]);

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-layout">
        <Sidebar />
        <main className="content-area">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tables-practice" element={<TablesPractice />} />
            <Route path="/squares-practice" element={<SquaresPractice />} />
            <Route path="/cubes-practice" element={<CubesPractice />} />
            <Route path="/alphabet-position" element={<AlphabetPosition />} />
            <Route path="/equidistant-pair" element={<EquidistantPair />} />
            <Route path="/number-series" element={<NumberSeries />} />
            <Route path="/coding-decoding" element={<CodingDecoding />} />
            <Route path="/blood-relations" element={<BloodRelations />} />
            <Route path="/direction-sense" element={<DirectionSense />} />
            <Route path="/ranking-order" element={<RankingOrder />} />
            <Route path="/progress-tracker" element={<ProgressTracker />} />
            <Route path="/daily-challenge" element={<DailyChallenge />} />
            <Route path="/mock-test" element={<MockTest />} />
            <Route path="/bookmarks-review" element={<BookmarksReview />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <PracticeProvider>
      <Router>
        <AppContent />
      </Router>
    </PracticeProvider>
  );
}

export default App;
