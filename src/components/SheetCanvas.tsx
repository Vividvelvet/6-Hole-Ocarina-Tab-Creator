import React from 'react';
import { Plus, X, Copy, AlertTriangle } from 'lucide-react';
import { OcarinaNote, SongMetadata, NOTE_LABELS, DURATIONS, NoteDuration } from '../types';
import { OcarinaIcon } from './OcarinaIcon';
import { sound } from '../utils/sound';

interface SheetCanvasProps {
  song: OcarinaNote[];
  setSong: React.Dispatch<React.SetStateAction<OcarinaNote[]>>;
  meta: SongMetadata;
  setMeta: React.Dispatch<React.SetStateAction<SongMetadata>>;
  playingIdx: number;
  showLyrics: boolean;
  onAddNote: (midi: number) => void;
  onOpenGuide: () => void;
}

export const SheetCanvas: React.FC<SheetCanvasProps> = ({
  song,
  setSong,
  meta,
  setMeta,
  playingIdx,
  showLyrics,
  onAddNote,
  onOpenGuide,
}) => {
  const handleDurationChange = (idx: number, duration: NoteDuration) => {
    setSong((prev) => {
      const updated = [...prev];
      updated[idx] = { ...updated[idx], duration };
      return updated;
    });
  };

  const handleLyricChange = (idx: number, lyric: string) => {
    setSong((prev) => {
      const updated = [...prev];
      updated[idx] = { ...updated[idx], lyric };
      return updated;
    });
  };

  const handleMidiChange = (idx: number, delta: number) => {
    setSong((prev) => {
      const updated = [...prev];
      const nextMidi = Math.max(60, Math.min(76, updated[idx].midi + delta));
      sound.playNote(nextMidi, updated[idx].duration);
      updated[idx] = { ...updated[idx], midi: nextMidi, warning: false };
      return updated;
    });
  };

  const handleDeleteNote = (idx: number) => {
    setSong((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleDuplicateNote = (idx: number) => {
    setSong((prev) => {
      const noteToCopy = prev[idx];
      const newNote: OcarinaNote = {
        ...noteToCopy,
        id: Math.random().toString(36).substring(2, 9),
      };
      const updated = [...prev];
      updated.splice(idx + 1, 0, newNote);
      return updated;
    });
  };

  const handleInsertBlank = (idx: number) => {
    setSong((prev) => {
      const prevNote = prev[idx];
      const newNote: OcarinaNote = {
        id: Math.random().toString(36).substring(2, 9),
        midi: prevNote ? prevNote.midi : 60,
        duration: '4n',
        lyric: '',
      };
      const updated = [...prev];
      updated.splice(idx + 1, 0, newNote);
      return updated;
    });
  };

  return (
    <div className="sheet-canvas bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl p-8 sm:p-10 lg:p-14 shadow-sm min-h-[850px] flex flex-col justify-between transition-colors">
      <div>
        {/* Score Header */}
        <div className="text-center mb-12 sm:mb-16">
          <input
            value={meta.title}
            onChange={(e) => setMeta({ ...meta, title: e.target.value })}
            className="font-serif-music text-4xl sm:text-5xl font-bold w-full bg-transparent text-center mb-3 outline-none text-stone-900 dark:text-stone-100 placeholder:text-stone-300 dark:placeholder:text-stone-700 transition"
            placeholder="Untitled Melody"
          />
          <div className="flex items-center justify-center gap-3 text-stone-400 dark:text-stone-500 text-sm font-medium">
            <input
              value={meta.composer}
              onChange={(e) => setMeta({ ...meta, composer: e.target.value })}
              className="bg-transparent text-right outline-none w-36 italic placeholder:text-stone-300 dark:placeholder:text-stone-700"
              placeholder="Composer"
            />
            <span className="text-stone-300 dark:text-stone-700 font-bold">&bull;</span>
            <input
              value={meta.year}
              onChange={(e) => setMeta({ ...meta, year: e.target.value })}
              className="bg-transparent text-left outline-none w-20 placeholder:text-stone-300 dark:placeholder:text-stone-700"
              placeholder="Year"
            />
          </div>
        </div>

        {/* Empty State */}
        {song.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center px-4 space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-orange-50 dark:bg-orange-950/30 text-orange-600 flex items-center justify-center mb-2">
              <OcarinaIcon midi={60} size={36} />
            </div>
            <h3 className="font-serif-music text-2xl font-bold text-stone-800 dark:text-stone-200">
              Your score is currently empty
            </h3>
            <p className="text-sm text-stone-500 max-w-md">
              Click any note in the left panel to begin composing, or explore the fingering chart and sample songs.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                onClick={() => onAddNote(60)}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl transition"
              >
                + Add Middle C (C5)
              </button>
              <button
                onClick={onOpenGuide}
                className="px-4 py-2 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 text-xs font-bold rounded-xl transition"
              >
                Open Fingering Chart
              </button>
            </div>
          </div>
        ) : (
          /* Note Grid */
          <div
            className="grid gap-y-12 gap-x-3 sm:gap-x-5"
            style={{
              gridTemplateColumns: `repeat(${meta.cols}, minmax(0, 1fr))`,
            }}
          >
            {song.map((note, idx) => {
              const isActive = playingIdx === idx;
              return (
                <div
                  key={note.id}
                  onMouseEnter={() => {
                    if (playingIdx === -1) {
                      sound.playNote(note.midi, note.duration);
                    }
                  }}
                  className={`group relative flex flex-col items-center p-2.5 rounded-2xl transition-all duration-200 ${
                    isActive ? 'active-note' : 'hover:bg-stone-50/80 dark:hover:bg-stone-800/40'
                  }`}
                >
                  {/* Warning tag for out-of-range MIDI notes */}
                  {note.warning && (
                    <span
                      title="Pitch was transposed to fit 6-hole pendant range (C5 - E6)"
                      className="absolute top-1 left-1 text-amber-500 no-print"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                    </span>
                  )}

                  {/* Note Number on Sheet */}
                  <span className="no-print absolute top-1.5 left-2 text-[9px] font-mono text-stone-300 dark:text-stone-700 group-hover:text-stone-400">
                    {idx + 1}
                  </span>

                  {/* Floating Action Buttons */}
                  <div className="no-print absolute -top-3.5 right-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 dark:bg-stone-800/90 backdrop-blur-xs p-0.5 rounded-lg shadow-sm border border-stone-200 dark:border-stone-700 z-10">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDuplicateNote(idx);
                      }}
                      title="Duplicate note"
                      className="p-1 text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 rounded hover:bg-stone-100 dark:hover:bg-stone-700"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteNote(idx);
                      }}
                      title="Delete note"
                      className="p-1 text-stone-400 hover:text-red-600 rounded hover:bg-red-50 dark:hover:bg-red-950/30"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Ocarina SVG Icon */}
                  <div
                    onClick={() => sound.playNote(note.midi, note.duration)}
                    className="cursor-pointer text-stone-900 dark:text-stone-100 transition-transform group-hover:scale-105"
                  >
                    <OcarinaIcon midi={note.midi} size={meta.tabScale} />
                  </div>

                  {/* Note Details & Controls */}
                  <div className="mt-3 flex flex-col items-center gap-1.5 w-full">
                    {/* Pitch Adjustment buttons on hover */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleMidiChange(idx, -1)}
                        className="no-print text-[9px] w-4 h-4 rounded hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-400 opacity-0 group-hover:opacity-100 transition font-bold"
                        title="Step Down"
                      >
                        -
                      </button>
                      <span className="text-[11px] font-bold text-stone-500 dark:text-stone-400 group-hover:text-stone-900 dark:group-hover:text-stone-100 transition">
                        {NOTE_LABELS[note.midi] || `M${note.midi}`}
                      </span>
                      <button
                        onClick={() => handleMidiChange(idx, 1)}
                        className="no-print text-[9px] w-4 h-4 rounded hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-400 opacity-0 group-hover:opacity-100 transition font-bold"
                        title="Step Up"
                      >
                        +
                      </button>
                    </div>

                    {/* Duration Select */}
                    <select
                      value={note.duration}
                      onChange={(e) => handleDurationChange(idx, e.target.value as NoteDuration)}
                      className="no-print text-[9px] font-semibold bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 px-1.5 py-0.5 rounded-md border-none outline-none cursor-pointer transition"
                    >
                      {Object.entries(DURATIONS).map(([val, label]) => (
                        <option key={val} value={val}>
                          {label}
                        </option>
                      ))}
                    </select>

                    {/* Duration print representation */}
                    <span className="hidden print:inline text-[10px] text-stone-500">
                      {note.duration}
                    </span>

                    {/* Lyrics Input */}
                    {showLyrics && (
                      <input
                        value={note.lyric}
                        onChange={(e) => handleLyricChange(idx, e.target.value)}
                        className="w-full text-center text-xs bg-transparent border-b border-dotted border-stone-300 dark:border-stone-700 focus:border-orange-500 outline-none py-0.5 text-stone-800 dark:text-stone-200 font-serif-music"
                        placeholder="..."
                      />
                    )}
                  </div>
                </div>
              );
            })}

            {/* Quick Add Plus Tile at End */}
            <div
              onClick={() => handleInsertBlank(song.length - 1)}
              className="no-print flex flex-col items-center justify-center p-4 border-2 border-dashed border-stone-200 dark:border-stone-800 hover:border-orange-400 dark:hover:border-orange-500 rounded-2xl cursor-pointer text-stone-400 hover:text-orange-600 dark:hover:text-orange-400 transition group min-h-[140px]"
            >
              <Plus className="w-5 h-5 group-hover:scale-125 transition-transform" />
              <span className="text-[10px] font-bold mt-2 uppercase tracking-wider">Add Note</span>
            </div>
          </div>
        )}
      </div>

      {/* Sheet Footer */}
      <div className="pt-12 mt-12 border-t border-stone-100 dark:border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 dark:text-stone-600">
        <span>6-Hole Pendant Ocarina Tablature System</span>
        <span className="mt-1 sm:mt-0 font-mono">Total Duration: {song.length} Notes &bull; Tempo: {meta.bpm} BPM</span>
      </div>
    </div>
  );
};
