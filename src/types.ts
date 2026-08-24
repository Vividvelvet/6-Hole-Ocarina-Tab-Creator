export type NoteDuration = '1n' | '2n' | '4n' | '8n';

export interface OcarinaNote {
  id: string;
  midi: number;
  duration: NoteDuration;
  lyric: string;
  warning?: boolean;
}

export interface SongMetadata {
  title: string;
  composer: string;
  year: string;
  bpm: number;
  cols: number;
  tabScale: number;
}

export type HoleState = 0 | 0.5 | 1; // 0 = open, 0.5 = half-covered, 1 = fully covered

// 6-hole Ocarina fingering map from standard C Major / Chromatic chart
// holes: [Top-Left, Top-Right, Bottom-Left, Bottom-Right, Thumb-Left, Thumb-Right]
export const MIDI_MAP: Record<number, [HoleState, HoleState, HoleState, HoleState, HoleState, HoleState]> = {
  60: [1, 1, 1, 1, 1, 1],       // C5: all 6 holes covered
  61: [1, 0.5, 1, 1, 1, 1],     // C#5: Top-Right half-covered, all others covered
  62: [1, 0, 1, 1, 1, 1],       // D5: Top-Right open, all others covered
  63: [1, 0, 1, 0.5, 1, 1],     // D#5: Top-Right open, Bottom-Right half, all others covered
  64: [1, 1, 1, 0, 1, 1],       // E5: Bottom-Right open, all others covered
  65: [1, 0, 1, 0, 1, 1],       // F5: Top-Right & Bottom-Right open, all others covered
  66: [0, 1, 1, 1, 1, 1],       // F#5: Top-Left open, all others covered
  67: [0, 0, 1, 1, 1, 1],       // G5: Top 2 open, Bottom 2 & Thumbs covered
  68: [0, 1, 1, 0, 1, 1],       // G#5: Top-Left open, Bottom-Right open, others covered
  69: [0, 0, 1, 0, 1, 1],       // A5: Top 2 open, Bottom-Right open, Bottom-Left & Thumbs covered
  70: [0, 0, 0, 1, 1, 1],       // A#5: Top 2 open, Bottom-Left open, Bottom-Right & Thumbs covered
  71: [0, 1, 0, 0, 1, 1],       // B5: Top-Right covered, others open on front, Thumbs covered
  72: [0, 0, 0, 0, 1, 1],       // C6 (High C): all 4 front holes open, 2 Thumbs covered
  73: [0, 1, 0, 0, 0, 1],       // C#6 (High C#): Top-Right covered, Thumb-Right covered, others open
  74: [0, 0, 0, 0, 0, 1],       // D6 (High D): all open except Thumb-Right covered
  75: [0, 1, 0, 0, 0, 0],       // D#6 (High D#): Top-Right covered, all others open
  76: [0, 0, 0, 0, 0, 0]        // E6 (High E): all 6 holes completely open
};

export const NOTE_LABELS: Record<number, string> = {
  60: 'C5',
  61: 'C♯5',
  62: 'D5',
  63: 'D♯5',
  64: 'E5',
  65: 'F5',
  66: 'F♯5',
  67: 'G5',
  68: 'G♯5',
  69: 'A5',
  70: 'A♯5',
  71: 'B5',
  72: 'C6',
  73: 'C♯6',
  74: 'D6',
  75: 'D♯6',
  76: 'E6'
};

export const DURATIONS: Record<NoteDuration, string> = {
  '1n': 'Whole (4)',
  '2n': 'Half (2)',
  '4n': 'Quarter (1)',
  '8n': 'Eighth (½)'
};

