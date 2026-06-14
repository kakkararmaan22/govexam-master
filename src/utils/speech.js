// GovExam Master - Speech Utilities Wrapper (Web Speech API)

// Text-to-Speech (Speech Synthesis) Wrapper
class SpeechSynthesisHelper {
  constructor() {
    this.synth = window.speechSynthesis;
    this.voices = [];
    this.currentVoice = null;
    this.rate = 1.0;
    this.pitch = 1.0;
    this.volume = 1.0;
    this.gender = 'female'; // 'male' or 'female'

    if (this.synth) {
      // Load voices when available
      this.loadVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  loadVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
    this.selectPreferredVoice();
  }

  setGender(gender) {
    this.gender = gender;
    this.selectPreferredVoice();
  }

  setRate(rate) {
    this.rate = Math.max(0.5, Math.min(2.0, parseFloat(rate)));
  }

  setPitch(pitch) {
    this.pitch = Math.max(0.5, Math.min(2.0, parseFloat(pitch)));
  }

  selectPreferredVoice() {
    if (this.voices.length === 0) return;

    // Filter English voices
    const englishVoices = this.voices.filter(v => v.lang.startsWith('en') || v.lang.startsWith('hi'));
    const searchPool = englishVoices.length > 0 ? englishVoices : this.voices;

    // We can search for typical male/female voice indicators in voice names
    // e.g. "David", "Google US English", "Microsoft Zira", "Hazel", "Ravi", "Heera"
    const maleNames = ['david', 'ravi', 'google uk english male', 'james', 'mark', 'george', 'zero'];
    const femaleNames = ['zira', 'heera', 'hazel', 'google us english', 'susan', 'linda', 'haruka'];

    let selected = null;
    if (this.gender === 'male') {
      selected = searchPool.find(v => maleNames.some(name => v.name.toLowerCase().includes(name)));
    } else {
      selected = searchPool.find(v => femaleNames.some(name => v.name.toLowerCase().includes(name)));
    }

    // Fallbacks
    if (!selected) {
      // Fallback to first voice in selection that matches language preference
      selected = searchPool.find(v => v.lang.includes('IN') || v.lang.includes('US') || v.lang.includes('GB')) || searchPool[0];
    }

    this.currentVoice = selected;
  }

  speak(text, onEndCallback = null, onErrorCallback = null) {
    if (!this.synth) {
      if (onErrorCallback) onErrorCallback("Speech synthesis not supported");
      return;
    }

    this.cancel();

    // Small hack for mobile web browsers to process utterance properly
    const utterance = new SpeechSynthesisUtterance(text);
    if (this.currentVoice) {
      utterance.voice = this.currentVoice;
    }
    
    utterance.rate = this.rate;
    utterance.pitch = this.pitch;
    utterance.volume = this.volume;

    utterance.onend = () => {
      if (onEndCallback) onEndCallback();
    };

    utterance.onerror = (event) => {
      console.error("SpeechSynthesis error:", event);
      if (onErrorCallback) onErrorCallback(event);
    };

    this.synth.speak(utterance);
  }

  cancel() {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  pause() {
    if (this.synth) {
      this.synth.pause();
    }
  }

  resume() {
    if (this.synth) {
      this.synth.resume();
    }
  }
}

// Speech-to-Text (Speech Recognition) Wrapper
class SpeechRecognitionHelper {
  constructor() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.recognition = SpeechRecognition ? new SpeechRecognition() : null;
    this.isListening = false;

    if (this.recognition) {
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      // Prefer English language (Indian accent/Global accent)
      this.recognition.lang = 'en-IN';
    }
  }

  isSupported() {
    return this.recognition !== null;
  }

  start(onResultCallback, onEndCallback, onErrorCallback) {
    if (!this.recognition) {
      if (onErrorCallback) onErrorCallback("Speech recognition not supported in this browser");
      return;
    }

    if (this.isListening) {
      this.stop();
    }

    this.isListening = true;

    this.recognition.onstart = () => {
      this.isListening = true;
    };

    this.recognition.onresult = (event) => {
      const result = event.results[0][0].transcript;
      if (onResultCallback) onResultCallback(result);
    };

    this.recognition.onerror = (event) => {
      console.error("SpeechRecognition error:", event.error);
      this.isListening = false;
      if (onErrorCallback) onErrorCallback(event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      if (onEndCallback) onEndCallback();
    };

    try {
      this.recognition.start();
    } catch (e) {
      console.error(e);
      if (onErrorCallback) onErrorCallback(e.message);
    }
  }

  stop() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
    }
  }
}

export const speechSynthesizer = new SpeechSynthesisHelper();
export const speechRecognizer = new SpeechRecognitionHelper();
export default { speechSynthesizer, speechRecognizer };
