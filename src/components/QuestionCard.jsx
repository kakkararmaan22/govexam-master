import React, { useState, useEffect, useRef } from 'react';
import { usePractice } from '../context/PracticeContext';
import {
  BookmarkIcon,
  CheckIcon,
  XMarkIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowPathIcon
} from '@heroicons/react/24/solid';
import styles from './QuestionCard.module.css';

const QuestionCard = ({ onSessionEnd }) => {
  const {
    session,
    submitSessionAnswer,
    nextQuestion,
    prevQuestion,
    resetPracticeSession,
    stopPracticeSession,
    toggleBookmark,
    bookmarks
  } = usePractice();

  const {
    isActive,
    questions,
    currentIndex,
    answers,
    isSpeedMode,
    speedTimer
  } = session;

  const currentQuestion = questions[currentIndex];
  const currentAnswerState = answers[currentIndex];

  const [userInput, setUserInput] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [speedProgress, setSpeedProgress] = useState(100);
  const [flashClass, setFlashClass] = useState(''); // correctFlash, wrongFlash
  
  const questionStartTimeRef = useRef(Date.now());
  const inputRef = useRef(null);
  const speedIntervalRef = useRef(null);
  const speedProgressIntervalRef = useRef(null);

  // Handle new question load
  useEffect(() => {
    if (!isActive || !currentQuestion) return;

    setUserInput(currentAnswerState?.answerText || '');
    setShowAnswer(false);
    setFlashClass('');
    questionStartTimeRef.current = Date.now();

    // Focus input
    if (inputRef.current) {
      inputRef.current.focus();
    }

    // Clean up timers
    if (speedIntervalRef.current) clearInterval(speedIntervalRef.current);
    if (speedProgressIntervalRef.current) clearInterval(speedProgressIntervalRef.current);

    // Speed practice mode timer logic
    if (isSpeedMode && !currentAnswerState) {
      const durationMs = speedTimer * 1000;
      const startTime = Date.now();
      
      setSpeedProgress(100);

      // Smooth progress bar animation
      speedProgressIntervalRef.current = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.max(0, 100 - (elapsed / durationMs) * 100);
        setSpeedProgress(progress);
        if (progress <= 0) {
          clearInterval(speedProgressIntervalRef.current);
        }
      }, 50);

      // Auto submission and transition
      speedIntervalRef.current = setTimeout(() => {
        handleAutoNext();
      }, durationMs);
    }

    return () => {
      if (speedIntervalRef.current) clearTimeout(speedIntervalRef.current);
      if (speedProgressIntervalRef.current) clearInterval(speedProgressIntervalRef.current);
    };
  }, [currentIndex, currentQuestion, isActive, isSpeedMode, speedTimer]);

  // Trigger auto next in speed mode
  const handleAutoNext = () => {
    if (!isActive) return;
    
    // Submit blank or whatever is typed currently
    const responseTime = Date.now() - questionStartTimeRef.current;
    submitSessionAnswer(currentIndex, userInput || 'No Answer', responseTime);

    // Move next or stop
    if (currentIndex < questions.length - 1) {
      nextQuestion();
    } else {
      handleStopSession();
    }
  };

  // Stop Session
  const handleStopSession = () => {
    const summary = stopPracticeSession();
    if (onSessionEnd) {
      onSessionEnd(summary);
    }
  };

  // Submit Answer Action
  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (!isActive || !currentQuestion) return;
    if (currentAnswerState) return; // Already answered

    const responseTime = Date.now() - questionStartTimeRef.current;
    const isCorrect = submitSessionAnswer(currentIndex, userInput, responseTime);

    if (isCorrect) {
      setFlashClass(styles.correctFlash);
    } else {
      setFlashClass(styles.wrongFlash);
    }
  };

  // Keyboard Shortcuts Handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isActive) return;

      const activeTag = document.activeElement?.tagName.toLowerCase();
      const isTyping = activeTag === 'input' || activeTag === 'textarea';

      // Shortcuts
      switch (e.key.toLowerCase()) {
        case 'enter':
          // Enter: Submit answer, then Next, then Finish
          if (isTyping || !isSpeedMode) {
            e.preventDefault();
            if (!currentAnswerState) {
              handleSubmit();
            } else if (currentIndex < questions.length - 1) {
              nextQuestion();
            } else {
              handleStopSession();
            }
          }
          break;
        case 'n':
          // Next Question
          if (!isTyping) {
            e.preventDefault();
            if (currentIndex < questions.length - 1) nextQuestion();
          }
          break;
        case 'p':
          // Previous Question
          if (!isTyping) {
            e.preventDefault();
            if (currentIndex > 0) prevQuestion();
          }
          break;
        case 's':
          // Start / Focus input
          if (!isTyping) {
            e.preventDefault();
            if (inputRef.current) inputRef.current.focus();
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isActive, currentIndex, questions.length, currentAnswerState, userInput]);

  if (!isActive || !currentQuestion) {
    return null;
  }

  const isBookmarked = bookmarks.some(b => b.question === currentQuestion.question);

  return (
    <div className={`${styles.card} glass ${flashClass}`}>
      {/* Top action row */}
      <div className={styles.header}>
        <div className={styles.questionIndex}>
          Question <span>{currentIndex + 1}</span> of <span>{questions.length}</span>
        </div>
        <div className={styles.topActions}>
          <button
            onClick={() => toggleBookmark(currentQuestion)}
            className={`${styles.bookmarkBtn} ${isBookmarked ? styles.bookmarked : ''}`}
            title="Bookmark Question"
            type="button"
          >
            <BookmarkIcon className={styles.headerIcon} />
          </button>
        </div>
      </div>

      {/* Speed Mode progress bar */}
      {isSpeedMode && (
        <div className={styles.progressBarBg}>
          <div className={styles.progressBarFill} style={{ width: `${speedProgress}%` }}></div>
        </div>
      )}

      {/* Question Display Area */}
      <div className={styles.displayArea}>
        <h2 className={styles.questionText}>{currentQuestion.question}</h2>
      </div>

      {/* Input Form / Status Feedback */}
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputContainer}>
          <input
            ref={inputRef}
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            disabled={!!currentAnswerState}
            placeholder="Type your answer here..."
            className={styles.input}
            autoComplete="off"
            autoFocus
          />
        </div>

        {/* Action Controls */}
        <div className={styles.controls}>
          <div className={styles.leftControls}>
            <button
              type="button"
              onClick={prevQuestion}
              disabled={currentIndex === 0}
              className={styles.navBtn}
              title="Previous Question (P)"
            >
              <ArrowLeftIcon className={styles.btnIcon} />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={nextQuestion}
              disabled={currentIndex === questions.length - 1}
              className={styles.navBtn}
              title="Next/Skip Question (N)"
            >
              <span>Skip</span>
              <ArrowRightIcon className={styles.btnIcon} />
            </button>
          </div>

          <div className={styles.rightControls}>
            {/* Show Answer Toggle */}
            <button
              type="button"
              onClick={() => setShowAnswer(!showAnswer)}
              className={styles.showAnswerBtn}
              title="Reveal Answer"
            >
              {showAnswer ? <EyeSlashIcon className={styles.btnIcon} /> : <EyeIcon className={styles.btnIcon} />}
              <span>{showAnswer ? 'Hide' : 'Reveal'}</span>
            </button>

            {/* Answer Submission & Progression button */}
            {!currentAnswerState ? (
              <button
                type="submit"
                className={styles.submitBtn}
                disabled={!userInput.trim()}
              >
                <CheckIcon className={styles.btnIcon} />
                <span>Submit</span>
              </button>
            ) : (
              <div className={styles.resultRow}>
                <div className={`${styles.resultBadge} ${currentAnswerState.isCorrect ? styles.correctBadge : styles.wrongBadge}`}>
                  {currentAnswerState.isCorrect ? (
                    <>
                      <CheckIcon className={styles.resultIcon} />
                      <span>Correct</span>
                    </>
                  ) : (
                    <>
                      <XMarkIcon className={styles.resultIcon} />
                      <span>Incorrect</span>
                    </>
                  )}
                </div>
                
                {currentIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className={styles.submitBtn}
                  >
                    <span>Next</span>
                    <ArrowRightIcon className={styles.btnIcon} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleStopSession}
                    className={styles.submitBtn}
                    style={{ background: 'var(--success)' }}
                  >
                    <span>Finish</span>
                    <CheckIcon className={styles.btnIcon} />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </form>

      {/* Answer & Explanation Panel */}
      {showAnswer && (
        <div className={`${styles.explanationPanel} animate-fade`}>
          <div className={styles.correctLabel}>Correct Answer:</div>
          <div className={styles.correctAnswerText}>{currentQuestion.answer}</div>
          {currentQuestion.explanation && (
            <>
              <div className={styles.expLabel}>Explanation:</div>
              <p className={styles.explanationText}>{currentQuestion.explanation}</p>
            </>
          )}
        </div>
      )}

      {/* Session Navigation Footer */}
      <div className={styles.footerControls}>
        <button type="button" onClick={resetPracticeSession} className={styles.resetBtn}>
          <ArrowPathIcon className={styles.footerIcon} />
          Reset Session
        </button>
        <button type="button" onClick={handleStopSession} className={styles.stopBtn}>
          <XMarkIcon className={styles.footerIcon} />
          End Practice & Save
        </button>
      </div>
    </div>
  );
};

export default QuestionCard;
