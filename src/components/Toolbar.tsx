import React, { useRef } from 'react';
import { Midi } from '@tonejs/midi';
import { 
  Play, 
  Square, 
  Volume2, 
  VolumeX, 
  Sun, 
  Moon, 
  Printer, 
  Music, 
  BookOpen, 
  Upload, 
  Download, 
  Trash2, 
  ArrowUp,
  ArrowDown,
  Save,
  FolderOpen,
  Plus,
  Home
} from 'lucide-react';
import { NOTE_LABELS, SongMetadata, OcarinaNote, NoteDuration } from '../types';

interface ToolbarProps {
  meta: SongMetadata;
  setMeta: React.Dispatch<React.SetStateAction<SongMetadata>>;
  song: OcarinaNote[];
  setSong: React.Dispatch<React.SetStateAction<OcarinaNote[]>>;
  isPlaying: boolean;
  onTogglePlay: () => void;
  isDark: boolean;
  setIsDark: React.Dispatch<React.SetStateAction<boolean>>;
  isMuted: boolean;
  setIsMuted: React.Dispatch<React.SetStateAction<boolean>>;
  showLyrics: boolean;
  setShowLyrics: React.Dispatch<React.SetStateAction<boolean>>;
  onOpenGuide: () => void;
  onAddNote: (midi: number) => void;
  onSaveToLibrary: () => void;
  onOpenLibrary: () => void;
  onNewScore: () => void;
  onGoToHome: () => void;
  saveFeedback: string | null;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  meta,
  setMeta,
  song,
  setSong,
  isPlaying,
  onTogglePlay,
  isDark,
  setIsDark,
  isMuted,
  setIsMuted,
  showLyrics,
  setShowLyrics,
  onOpenGuide,
  onAddNote,
  onSaveToLibrary,
  onOpenLibrary,
  onNewScore,
  onGoToHome,
  saveFeedback,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const jsonInputRef = useRef<HTMLInputElement>(null);

  const getMaxScale = () => {
    if (meta.cols >= 10) return 60;
    if (meta.cols === 8) return 85;
    return 120;
  };

  const handleMidiUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const arrayBuffer = await file.arrayBuffer();
      const midiData = new Midi(arrayBuffer);
      
      const allNotes: Array<{ time: number; midi: number; duration: number }> = [];
      midiData.tracks.forEach((track) => {
        track.notes.forEach((n) => {
          allNotes.push({ time: n.time, midi: n.midi, duration: n.duration });
        });
      });

      if (allNotes.length === 0) {
        alert('No notes found in the uploaded MIDI file.');
        return;
      }

      allNotes.sort((a, b) => a.time - b.time);
      const minMidi = Math.min(...allNotes.map((n) => n.midi));
      const shift = 60 - minMidi; // Shift base note to C5 (MIDI 60)

      const parsedNotes: OcarinaNote[] = allNotes.map((n) => {
        const targetMidi = Math.max(60, Math.min(76, n.midi + shift));
        let dur: NoteDuration = '4n';
        if (n.duration > 1.5) dur = '1n';
        else if (n.duration > 0.8) dur = '2n';
        else if (n.duration > 0.35) dur = '4n';
        else dur = '8n';

        return {
          id: Math.random().toString(36).substring(2, 9),
          midi: targetMidi,
          duration: dur,
          lyric: '',
          warning: n.midi + shift > 76 || n.midi + shift < 60,
        };
      });

      setSong(parsedNotes);
      setMeta((prev) => ({
        ...prev,
        title: midiData.header.name || file.name.replace(/\.[^/.]+$/, '') || 'Imported Song',
        bpm: Math.round(midiData.header.tempos[0]?.bpm || prev.bpm || 120),
      }));
    } catch (err) {
      console.error('Failed to parse MIDI:', err);
      alert('Could not parse this MIDI file.');
    } finally {
      if (e.target) e.target.value = '';
    }
  };

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify({ meta, song }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${(meta.title || 'ocarina_score').toLowerCase().replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.song && Array.isArray(parsed.song)) {
          setSong(parsed.song);
          if (parsed.meta) {
            setMeta((prev) => ({ ...prev, ...parsed.meta }));
          }
        }
      } catch {
        alert('Invalid JSON score file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const transpose = (semitones: number) => {
    setSong((prev) =>
      prev.map((n) => {
        const nextMidi = Math.max(60, Math.min(76, n.midi + semitones));
        return {
          ...n,
          midi: nextMidi,
          warning: n.midi + semitones < 60 || n.midi + semitones > 76,
        };
      })
    );
  };

  return (
    <div className="bg-white dark:bg-stone-900 p-5 md:p-6 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-xl space-y-5 sticky top-6">
      {/* Header & Global Controls */}
      <div className="flex justify-between items-center pb-3 border-b border-stone-100 dark:border-stone-800">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onGoToHome}
            title="Return to Main Menu / Home"
            className="px-3 py-1.5 rounded-xl bg-orange-50 dark:bg-orange-950/40 hover:bg-orange-100 dark:hover:bg-orange-900/60 text-orange-700 dark:text-orange-300 font-bold text-xs flex items-center gap-1.5 transition border border-orange-200/60 dark:border-orange-800/60"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <div>
            <h2 className="font-serif-music text-xl font-bold tracking-tight text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
              <Music className="w-4 h-4 text-orange-600 dark:text-orange-500" />
              Tab Builder
            </h2>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 font-medium">6-Hole Pendant Tab Editor</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsMuted(!isMuted)}
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            className="p-2 rounded-xl text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsDark(!isDark)}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-xl text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Library / Save Actions */}
      <div className="space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onSaveToLibrary}
            className="py-2.5 px-3 bg-stone-900 dark:bg-stone-100 hover:opacity-90 text-white dark:text-stone-900 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Save className="w-3.5 h-3.5" />
            {saveFeedback ? saveFeedback : 'Save Song'}
          </button>

          <button
            onClick={onOpenLibrary}
            className="py-2.5 px-3 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border border-stone-200 dark:border-stone-700"
          >
            <FolderOpen className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
            My Library
          </button>
        </div>

        <button
          onClick={onNewScore}
          className="w-full py-1.5 text-[11px] font-semibold text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 flex items-center justify-center gap-1 transition"
        >
          <Plus className="w-3.5 h-3.5" />
          Start New Blank Score
        </button>
      </div>

      {/* Main Playback Button */}
      <div className="space-y-2.5 pt-2 border-t border-stone-100 dark:border-stone-800">
        <button
          onClick={onTogglePlay}
          className={`w-full py-3.5 px-4 rounded-2xl font-bold text-sm shadow-md flex items-center justify-center gap-2.5 transition active:scale-[0.98] ${
            isPlaying
              ? 'bg-red-600 hover:bg-red-700 text-white shadow-red-500/20'
              : 'bg-orange-600 hover:bg-orange-700 text-white shadow-orange-500/25'
          }`}
        >
          {isPlaying ? (
            <>
              <Square className="w-4 h-4 fill-current" />
              STOP
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              PLAY SEQUENCE
            </>
          )}
        </button>

        {/* Tempo & Transpose */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-stone-50 dark:bg-stone-800/60 p-2 rounded-xl border border-stone-200 dark:border-stone-800 flex items-center justify-between">
            <span className="text-[11px] text-stone-500 font-semibold">BPM: {meta.bpm}</span>
            <input
              type="range"
              min="50"
              max="240"
              value={meta.bpm}
              onChange={(e) => setMeta({ ...meta, bpm: Number(e.target.value) })}
              className="w-16 h-1.5 bg-stone-200 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer accent-orange-600"
            />
          </div>

          <div className="bg-stone-50 dark:bg-stone-800/60 p-1.5 rounded-xl border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-1">
            <span className="text-[10px] text-stone-500 font-semibold pl-1">Pitch:</span>
            <div className="flex gap-1">
              <button
                onClick={() => transpose(-1)}
                title="Transpose down 1 semitone"
                className="px-2 py-1 bg-white dark:bg-stone-700 hover:bg-stone-100 rounded-lg text-[10px] font-bold border border-stone-200 dark:border-stone-600 flex items-center"
              >
                <ArrowDown className="w-3 h-3 mr-0.5" /> -1
              </button>
              <button
                onClick={() => transpose(1)}
                title="Transpose up 1 semitone"
                className="px-2 py-1 bg-white dark:bg-stone-700 hover:bg-stone-100 rounded-lg text-[10px] font-bold border border-stone-200 dark:border-stone-600 flex items-center"
              >
                <ArrowUp className="w-3 h-3 mr-0.5" /> +1
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Note Insertion Palette */}
      <div className="space-y-2 pt-1 border-t border-stone-100 dark:border-stone-800">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest">
            Notes (C5 - E6)
          </label>
          <button
            onClick={onOpenGuide}
            className="text-[11px] font-semibold text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1"
          >
            <BookOpen className="w-3 h-3" />
            Fingering Chart
          </button>
        </div>

        <div className="grid grid-cols-4 gap-1 max-h-40 overflow-y-auto pr-0.5">
          {Object.entries(NOTE_LABELS).map(([mStr, label]) => {
            const m = Number(mStr);
            const isSharp = label.includes('♯');
            return (
              <button
                key={m}
                onClick={() => onAddNote(m)}
                className={`py-2 text-[10px] font-bold border dark:border-stone-700 rounded-lg transition hover:bg-orange-600 hover:text-white ${
                  isSharp
                    ? 'bg-stone-100 dark:bg-stone-800/80 text-stone-900 dark:text-stone-100'
                    : 'bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-200'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Layout & Sizing */}
      <div className="space-y-3 pt-2 border-t border-stone-100 dark:border-stone-800">
        <div>
          <label className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest block mb-1.5">
            Layout & Sizing
          </label>
          <div className="flex bg-stone-100 dark:bg-stone-800 p-1 rounded-xl mb-3">
            {[6, 8, 10].map((c) => (
              <button
                key={c}
                onClick={() => {
                  const max = c === 10 ? 60 : c === 8 ? 85 : 120;
                  setMeta({ ...meta, cols: c, tabScale: max });
                }}
                className={`flex-1 py-1 text-xs font-bold rounded-md transition ${
                  meta.cols === c
                    ? 'bg-white dark:bg-stone-700 shadow-sm text-stone-900 dark:text-stone-100'
                    : 'text-stone-400'
                }`}
              >
                {c} Cols
              </button>
            ))}
          </div>
          <input
            type="range"
            min="40"
            max={getMaxScale()}
            value={meta.tabScale}
            onChange={(e) => setMeta({ ...meta, tabScale: Number(e.target.value) })}
            className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer dark:bg-stone-700 accent-orange-600"
          />
        </div>
      </div>

      {/* MIDI & Export Actions */}
      <div className="space-y-2 pt-2 border-t border-stone-100 dark:border-stone-800">
        <label className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest block mb-1">
          Import & Print
        </label>
        
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="py-2 px-2.5 text-xs font-bold rounded-lg border dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 transition flex items-center justify-center gap-1.5 text-stone-700 dark:text-stone-300"
          >
            <Upload className="w-3.5 h-3.5" />
            Import MIDI
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".mid,.midi"
            onChange={handleMidiUpload}
            className="hidden"
          />

          <button
            onClick={() => window.print()}
            className="py-2 px-2.5 text-xs bg-black dark:bg-white dark:text-black text-white rounded-lg font-bold hover:opacity-90 transition flex items-center justify-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            Print PDF
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => setShowLyrics(!showLyrics)}
            className={`py-2 text-xs font-bold rounded-lg border dark:border-stone-700 transition ${
              showLyrics
                ? 'bg-orange-500 text-white border-transparent'
                : 'text-stone-700 dark:text-stone-300'
            }`}
          >
            Lyrics Mode
          </button>

          <button
            onClick={handleExportJSON}
            title="Download score JSON backup"
            className="py-2 text-xs font-bold rounded-lg border dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 transition flex items-center justify-center gap-1"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON
          </button>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => jsonInputRef.current?.click()}
            className="flex-1 py-1.5 text-[11px] font-semibold text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 transition text-center"
          >
            Load JSON File
          </button>
          <input
            ref={jsonInputRef}
            type="file"
            accept=".json"
            onChange={handleImportJSON}
            className="hidden"
          />

          <button
            onClick={() => {
              if (confirm('Clear all notes in the score?')) {
                setSong([]);
              }
            }}
            className="text-[11px] font-semibold text-stone-400 hover:text-red-500 transition flex items-center gap-1 px-2 py-1.5"
          >
            <Trash2 className="w-3 h-3" />
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};
