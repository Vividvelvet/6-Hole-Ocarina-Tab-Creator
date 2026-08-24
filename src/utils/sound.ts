import * as Tone from 'tone';

class SoundEngine {
  private synth: Tone.PolySynth | null = null;
  private isInitialized = false;

  private init() {
    if (this.synth) return;
    try {
      // Warm, gentle ocarina-like flute tone using sine oscillator with smooth envelope and low-pass filter
      const filter = new Tone.Filter(2400, 'lowpass').toDestination();
      const reverb = new Tone.Reverb({ decay: 1.5, wet: 0.2 }).connect(filter);
      
      this.synth = new Tone.PolySynth(Tone.Synth, {
        oscillator: {
          type: 'sine',
        },
        envelope: {
          attack: 0.06,
          decay: 0.15,
          sustain: 0.8,
          release: 0.5,
        },
      }).connect(reverb);

      this.isInitialized = true;
    } catch (err) {
      console.warn('SoundEngine init warning:', err);
    }
  }

  public async startAudioContext() {
    if (Tone.context.state !== 'running') {
      await Tone.start();
    }
    if (!this.synth) {
      this.init();
    }
  }

  public async playNote(midiNum: number, durationStr: string = '4n', isMuted: boolean = false) {
    if (isMuted || midiNum === undefined || isNaN(midiNum)) return;
    try {
      await this.startAudioContext();
      if (!this.synth) this.init();
      
      const freq = Tone.Frequency(Number(midiNum), 'midi').toFrequency();
      this.synth?.triggerAttackRelease(freq, durationStr);
    } catch (err) {
      console.warn('Audio playback error:', err);
    }
  }

  public stopAll() {
    try {
      Tone.Transport.stop();
      Tone.Transport.cancel();
    } catch {
      // ignore
    }
  }
}

export const sound = new SoundEngine();
