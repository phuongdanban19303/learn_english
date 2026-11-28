// Speech Service wrapping Web Speech Synthesis API
// Enables multi-character voice acting, speed manipulation, and boundary callbacks

class SpeechService {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.voices = [];
    this.currentUtterance = null;
    this.currentLineIndex = 0;
    this.lines = [];
    this.preferredVoiceName = null;
    this.rate = 0.95; // Slightly slower than 1.0 for clearer, warmer pronunciation
    this.isPlaying = false;
    this.isPaused = false;
    this.onLineChangeCallback = null;
    this.onStatusChangeCallback = null;
    this.onWordBoundaryCallback = null;
    this.speakerVoiceMap = new Map();

    if (this.synth) {
      this.loadVoices();
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  // Pre-configured character traits (pitch, rate multiplier, distinctive sound)
  static CHARACTER_TRAITS = {
    // 5C Florist Shop: Rachel (worried, mature, deeper) vs Tina (young, energetic, reassuring, bright)
    rachel: { gender: 'female', pitch: 0.86, rateMultiplier: 0.92, label: 'Rachel (Trầm, Lo lắng)' },
    tina: { gender: 'female', pitch: 1.24, rateMultiplier: 1.05, label: 'Tina (Cao, Vui vẻ, Trấn an)' },
    annie: { gender: 'female', pitch: 0.94, rateMultiplier: 0.88, label: 'Annie (Xúc động, Buồn)' },

    // 5B Job Fair: Sara (optimistic, bright), Marco (male, calm), Kate (thoughtful)
    sara: { gender: 'female', pitch: 1.18, rateMultiplier: 1.02, label: 'Sara (Lạc quan, Tươi tắn)' },
    marco: { gender: 'male', pitch: 0.86, rateMultiplier: 0.94, label: 'Marco (Nam trầm, Tự tin)' },
    kate: { gender: 'female', pitch: 0.98, rateMultiplier: 0.95, label: 'Kate (Điềm đạm)' },

    // 5A Work rules: Alisha, Jason, Megan
    alisha: { gender: 'female', pitch: 1.16, rateMultiplier: 1.02, label: 'Alisha (Nhiệt tình)' },
    jason: { gender: 'male', pitch: 0.90, rateMultiplier: 0.98, label: 'Jason (Nam tính)' },
    megan: { gender: 'female', pitch: 0.94, rateMultiplier: 0.95, label: 'Megan (Chuyên nghiệp)' },

    // Workbook & Writing: Josh, Malcolm, James, Cara, Freya, Penny
    josh: { gender: 'male', pitch: 0.86, rateMultiplier: 0.94, label: 'Josh (Nam trầm)' },
    malcolm: { gender: 'male', pitch: 0.84, rateMultiplier: 0.90, label: 'Malcolm (Chững chạc)' },
    james: { gender: 'male', pitch: 0.92, rateMultiplier: 0.98, label: 'James (Trẻ trung)' },
    cara: { gender: 'female', pitch: 1.14, rateMultiplier: 1.0, label: 'Cara (Sôi nổi)' },
    freya: { gender: 'female', pitch: 0.96, rateMultiplier: 0.95, label: 'Freya (Nhẹ nhàng)' },
    penny: { gender: 'female', pitch: 0.92, rateMultiplier: 0.93, label: 'Penny (Trang trọng)' },

    // General roles
    interviewer: { gender: 'male', pitch: 0.86, rateMultiplier: 0.92, label: 'Người phỏng vấn' },
    student: { gender: 'female', pitch: 1.10, rateMultiplier: 1.0, label: 'Học viên' },
    receptionist: { gender: 'female', pitch: 1.18, rateMultiplier: 1.03, label: 'Lễ tân' }
  };

  loadVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
  }

  getAvailableEnglishVoices() {
    if (!this.voices || !this.voices.length) this.loadVoices();
    return (this.voices || []).filter(v => v.lang && v.lang.startsWith('en'));
  }

  setPreferredVoice(name) {
    this.preferredVoiceName = name;
  }

  // Get categorized voice pools
  getCategorizedVoices() {
    const enVoices = this.getAvailableEnglishVoices();
    const femaleVoices = [];
    const maleVoices = [];

    const naturalFemaleNames = /jenny|aria|samantha|sonia|libby|clara|natasha|victoria|karen|moira|fiona|zira/i;
    const naturalMaleNames = /guy|christopher|ryan|eric|oliver|arthur|daniel|alex|tom|david/i;

    enVoices.forEach(v => {
      const name = v.name.toLowerCase();
      if (/female/i.test(name) || naturalFemaleNames.test(name)) {
        femaleVoices.push(v);
      } else if (/male/i.test(name) || naturalMaleNames.test(name)) {
        maleVoices.push(v);
      } else {
        if (femaleVoices.length <= maleVoices.length) femaleVoices.push(v);
        else maleVoices.push(v);
      }
    });

    return {
      all: enVoices,
      female: femaleVoices.length ? femaleVoices : enVoices,
      male: maleVoices.length ? maleVoices : enVoices
    };
  }

  // Set up multi-character voice mapping for a dialogue so every speaker sounds completely unique
  setupDialogueSpeakers(dialogueLines = []) {
    this.speakerVoiceMap.clear();
    const pools = this.getCategorizedVoices();
    const uniqueSpeakers = [...new Set(dialogueLines.map(l => l.speaker || '').filter(Boolean))];

    let femaleVoiceIdx = 0;
    let maleVoiceIdx = 0;

    uniqueSpeakers.forEach((speakerName, index) => {
      const key = speakerName.toLowerCase().trim();
      const trait = SpeechService.CHARACTER_TRAITS[key] || {};
      const gender = trait.gender || (dialogueLines.find(l => l.speaker === speakerName)?.gender) || (index % 2 === 0 ? 'female' : 'male');

      let assignedVoice = null;
      let pitch = trait.pitch || (gender === 'female' ? (index % 2 === 0 ? 1.20 : 0.88) : (index % 2 === 0 ? 0.85 : 1.0));
      let rateMultiplier = trait.rateMultiplier || 1.0;

      if (this.preferredVoiceName) {
        assignedVoice = pools.all.find(v => v.name === this.preferredVoiceName) || pools.all[0];
        // Even if user selected 1 base voice, differentiate pitch and speed strongly
        pitch = trait.pitch || (index % 2 === 0 ? 1.22 : 0.86);
        rateMultiplier = index % 2 === 0 ? 1.04 : 0.93;
      } else if (gender === 'female') {
        assignedVoice = pools.female[femaleVoiceIdx % pools.female.length];
        femaleVoiceIdx++;
        // If system only has 1 female voice, accentuate pitch difference
        if (pools.female.length <= 1) {
          pitch = trait.pitch || (index % 2 === 0 ? 1.25 : 0.86);
        }
      } else {
        assignedVoice = pools.male[maleVoiceIdx % pools.male.length];
        maleVoiceIdx++;
        if (pools.male.length <= 1) {
          pitch = trait.pitch || (index % 2 === 0 ? 0.82 : 1.04);
        }
      }

      this.speakerVoiceMap.set(speakerName, {
        voice: assignedVoice,
        pitch,
        rateMultiplier,
        gender,
        label: trait.label || speakerName
      });
    });
  }

  getSpeakerConfig(speakerName, fallbackGender = 'female') {
    if (speakerName && this.speakerVoiceMap.has(speakerName)) {
      return this.speakerVoiceMap.get(speakerName);
    }

    const key = (speakerName || '').toLowerCase().trim();
    const trait = SpeechService.CHARACTER_TRAITS[key];
    const gender = trait?.gender || fallbackGender;
    const voice = this.getEnglishVoice(gender);

    return {
      voice,
      pitch: trait?.pitch || (gender === 'female' ? 1.08 : 0.90),
      rateMultiplier: trait?.rateMultiplier || 1.0,
      gender,
      label: trait?.label || speakerName || 'Voice'
    };
  }

  getEnglishVoice(gender = 'female') {
    if (!this.voices || !this.voices.length) this.loadVoices();
    if (!this.voices || !this.voices.length) return null;

    const enVoices = this.voices.filter(v => v.lang && v.lang.startsWith('en'));
    if (!enVoices.length) return this.voices[0] || null;

    if (this.preferredVoiceName) {
      const match = enVoices.find(v => v.name === this.preferredVoiceName);
      if (match) return match;
    }

    const naturalVoices = enVoices.filter(v => 
      /natural|online|neural|multilingual|premium/i.test(v.name)
    );

    const googleVoices = enVoices.filter(v => /google/i.test(v.name));

    if (gender === 'female') {
      const naturalFemale = naturalVoices.find(v => /jenny|aria|samantha|sonia|libby|clara|natasha/i.test(v.name));
      if (naturalFemale) return naturalFemale;

      const googleFemale = googleVoices.find(v => /female|uk|us/i.test(v.name));
      if (googleFemale) return googleFemale;

      const warmFemale = enVoices.find(v => 
        /samantha|victoria|karen|moira|fiona|catherine/i.test(v.name)
      );
      if (warmFemale) return warmFemale;

      const standardFemale = enVoices.find(v => /female|zira/i.test(v.name));
      return standardFemale || enVoices[0];
    } else {
      const naturalMale = naturalVoices.find(v => /guy|christopher|ryan|eric|oliver|arthur/i.test(v.name));
      if (naturalMale) return naturalMale;

      const googleMale = googleVoices.find(v => /male/i.test(v.name));
      if (googleMale) return googleMale;

      const warmMale = enVoices.find(v => 
        /daniel|alex|tom|oliver/i.test(v.name)
      );
      if (warmMale) return warmMale;

      const standardMale = enVoices.find(v => /male|david/i.test(v.name));
      return standardMale || enVoices[enVoices.length - 1];
    }
  }

  // Single sentence / vocabulary pronunciation method with speaker voice profiling
  speakSingleText(text, gender = 'female', rate = 0.95, speaker = '') {
    if (!text) return;
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      console.warn("SpeechSynthesis not supported on this device/browser.");
      return;
    }

    try {
      const synth = window.speechSynthesis;
      if (synth.paused) {
        synth.resume();
      }
      synth.cancel(); // Clear any hung queue

      const config = this.getSpeakerConfig(speaker, gender);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = (rate || 0.95) * (config?.rateMultiplier || 1.0);
      utterance.pitch = config?.pitch || (gender === 'female' ? 1.05 : 0.95);

      if (config?.voice) {
        utterance.voice = config.voice;
      }

      utterance.onerror = (e) => {
        if (e.error !== 'canceled' && e.error !== 'interrupted') {
          console.warn("Speech error:", e.error);
        }
      };

      // In Chrome/Windows, calling speak immediately after cancel() can drop the utterance.
      // A 20ms timeout ensures cancel() completes and voice plays reliably.
      setTimeout(() => {
        try {
          if (synth.paused) synth.resume();
          synth.speak(utterance);
        } catch (innerErr) {
          console.warn("Error in speak callback:", innerErr);
        }
      }, 20);
    } catch (err) {
      console.error("Error invoking speech synthesis:", err);
    }
  }

  playDialogue(dialogueLines, startIndex = 0, onLineChange, onStatusChange, onWordBoundary) {
    this.stop();
    this.lines = dialogueLines || [];
    this.currentLineIndex = startIndex >= 0 && startIndex < this.lines.length ? startIndex : 0;
    this.onLineChangeCallback = onLineChange;
    this.onStatusChangeCallback = onStatusChange;
    this.onWordBoundaryCallback = onWordBoundary;
    this.isPlaying = true;
    this.isPaused = false;

    // Automatically set up unique distinct voices for every speaker
    this.setupDialogueSpeakers(this.lines);

    if (this.onStatusChangeCallback) {
      this.onStatusChangeCallback({ isPlaying: true, isPaused: false });
    }

    this.speakCurrentLine();
  }

  speakCurrentLine() {
    if (!this.synth || !this.isPlaying || this.currentLineIndex >= this.lines.length) {
      this.isPlaying = false;
      this.isPaused = false;
      if (this.onStatusChangeCallback) {
        this.onStatusChangeCallback({ isPlaying: false, isPaused: false, ended: true });
      }
      return;
    }

    const item = this.lines[this.currentLineIndex];
    if (this.onLineChangeCallback) {
      this.onLineChangeCallback(this.currentLineIndex, item);
    }

    const speaker = item.speaker || '';
    const config = this.getSpeakerConfig(speaker, item.gender || 'female');

    const textToSpeak = item.text || item.sentence || '';
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = this.rate * (config.rateMultiplier || 1.0);
    utterance.pitch = config.pitch || (item.gender === 'female' ? 1.05 : 0.95);

    if (config.voice) {
      utterance.voice = config.voice;
    }

    utterance.onboundary = (e) => {
      if (this.onWordBoundaryCallback && e.name === 'word') {
        this.onWordBoundaryCallback({
          charIndex: e.charIndex,
          elapsedTime: e.elapsedTime,
          lineIndex: this.currentLineIndex
        });
      }
    };

    utterance.onend = () => {
      if (!this.isPlaying || this.isPaused) return;
      this.currentLineIndex++;
      if (this.currentLineIndex < this.lines.length) {
        setTimeout(() => {
          if (this.isPlaying && !this.isPaused) {
            this.speakCurrentLine();
          }
        }, 450);
      } else {
        this.isPlaying = false;
        this.isPaused = false;
        if (this.onStatusChangeCallback) {
          this.onStatusChangeCallback({ isPlaying: false, isPaused: false, ended: true });
        }
      }
    };

    utterance.onerror = (e) => {
      if (e.error !== 'canceled' && e.error !== 'interrupted') {
        this.currentLineIndex++;
        if (this.currentLineIndex < this.lines.length && this.isPlaying) {
          this.speakCurrentLine();
        }
      }
    };

    this.currentUtterance = utterance;
    if (this.synth.paused) {
      this.synth.resume();
    }
    this.synth.cancel();
    setTimeout(() => {
      try {
        if (this.isPlaying && this.synth) {
          if (this.synth.paused) this.synth.resume();
          this.synth.speak(utterance);
        }
      } catch (err) {
        console.warn("Error in speakCurrentLine:", err);
      }
    }, 20);
  }

  pause() {
    if (!this.synth || !this.isPlaying) return;
    this.synth.pause();
    this.isPaused = true;
    if (this.onStatusChangeCallback) {
      this.onStatusChangeCallback({ isPlaying: true, isPaused: true });
    }
  }

  resume() {
    if (!this.synth) return;
    if (this.isPaused) {
      this.synth.resume();
      this.isPaused = false;
      if (this.onStatusChangeCallback) {
        this.onStatusChangeCallback({ isPlaying: true, isPaused: false });
      }
    } else if (!this.isPlaying && this.lines.length) {
      this.playDialogue(this.lines, this.currentLineIndex, this.onLineChangeCallback, this.onStatusChangeCallback, this.onWordBoundaryCallback);
    }
  }

  rewindOneLine() {
    if (!this.lines.length) return;
    this.currentLineIndex = Math.max(0, this.currentLineIndex - 1);
    if (this.isPlaying) {
      this.synth.cancel();
      this.speakCurrentLine();
    }
  }

  forwardOneLine() {
    if (!this.lines.length) return;
    if (this.currentLineIndex < this.lines.length - 1) {
      this.currentLineIndex++;
      if (this.isPlaying) {
        this.synth.cancel();
        this.speakCurrentLine();
      }
    }
  }

  jumpToLine(targetIndex) {
    if (!this.lines.length) return;
    const clamped = Math.max(0, Math.min(targetIndex, this.lines.length - 1));
    this.currentLineIndex = clamped;
    if (this.isPlaying) {
      this.synth.cancel();
      this.speakCurrentLine();
    } else {
      this.playDialogue(this.lines, clamped, this.onLineChangeCallback, this.onStatusChangeCallback, this.onWordBoundaryCallback);
    }
  }

  setRate(newRate) {
    this.rate = newRate;
    if (this.isPlaying && !this.isPaused) {
      this.synth.cancel();
      this.speakCurrentLine();
    }
  }

  stop() {
    this.isPlaying = false;
    this.isPaused = false;
    if (this.synth) {
      this.synth.cancel();
    }
    if (this.onStatusChangeCallback) {
      this.onStatusChangeCallback({ isPlaying: false, isPaused: false });
    }
  }
}

export const speechService = new SpeechService();
