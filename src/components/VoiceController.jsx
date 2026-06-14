import React from 'react';
import { usePractice } from '../context/PracticeContext';
import { speechRecognizer } from '../utils/speech';
import {
  SpeakerWaveIcon,
  MicrophoneIcon,
  AdjustmentsVerticalIcon
} from '@heroicons/react/24/solid';
import styles from './VoiceController.module.css';

const VoiceController = () => {
  const { voiceSettings, setVoiceSettings } = usePractice();

  const handleGenderChange = (gender) => {
    setVoiceSettings(prev => ({ ...prev, gender }));
  };

  const handleSliderChange = (setting, value) => {
    setVoiceSettings(prev => ({ ...prev, [setting]: parseFloat(value) }));
  };

  const isRecognitionSupported = speechRecognizer.isSupported();

  return (
    <div className={`${styles.panel} glass`}>
      <div className={styles.sectionHeader}>
        <AdjustmentsVerticalIcon className={styles.headerIcon} />
        <h3>Voice Practice Controls</h3>
      </div>

      <div className={styles.controlsGrid}>
        {/* Gender Selection */}
        <div className={styles.controlGroup}>
          <label>Speaker Gender</label>
          <div className={styles.segmentedControl}>
            <button
              onClick={() => handleGenderChange('female')}
              className={`${styles.segmentBtn} ${voiceSettings.gender === 'female' ? styles.activeSegment : ''}`}
            >
              Female Voice
            </button>
            <button
              onClick={() => handleGenderChange('male')}
              className={`${styles.segmentBtn} ${voiceSettings.gender === 'male' ? styles.activeSegment : ''}`}
            >
              Male Voice
            </button>
          </div>
        </div>

        {/* Speed Slider */}
        <div className={styles.controlGroup}>
          <div className={styles.labelRow}>
            <label htmlFor="voice-speed">Speech Speed</label>
            <span className={styles.valueDisplay}>{voiceSettings.rate}x</span>
          </div>
          <input
            id="voice-speed"
            type="range"
            min="0.5"
            max="2.0"
            step="0.1"
            value={voiceSettings.rate}
            onChange={(e) => handleSliderChange('rate', e.target.value)}
            className={styles.slider}
          />
        </div>

        {/* Pitch Slider */}
        <div className={styles.controlGroup}>
          <div className={styles.labelRow}>
            <label htmlFor="voice-pitch">Speech Pitch</label>
            <span className={styles.valueDisplay}>{voiceSettings.pitch}x</span>
          </div>
          <input
            id="voice-pitch"
            type="range"
            min="0.5"
            max="1.5"
            step="0.1"
            value={voiceSettings.pitch}
            onChange={(e) => handleSliderChange('pitch', e.target.value)}
            className={styles.slider}
          />
        </div>
      </div>

      {/* Speech Recognition Info */}
      <div className={styles.recognitionInfo}>
        <div className={styles.infoRow}>
          <MicrophoneIcon className={styles.micIcon} />
          <div>
            <div className={styles.statusTitle}>
              Voice Input Status: {isRecognitionSupported ? 'Available' : 'Unsupported'}
            </div>
            <div className={styles.statusDesc}>
              {isRecognitionSupported
                ? 'Speak your answer aloud. Press V or click the mic to begin.'
                : 'Speech-to-Text is not supported in this browser. Try Google Chrome.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceController;
