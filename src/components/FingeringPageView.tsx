import React, { useState } from 'react';
import { NOTE_LABELS } from '../types';
import { OcarinaIcon } from './OcarinaIcon';
import { sound } from '../utils/sound';
import { 
  ArrowLeft, 
  Volume2, 
  VolumeX, 
  Sun, 
  Moon, 
  Music, 
  Printer, 
  Sparkles,
  Info
} from 'lucide-react';

interface FingeringPageViewProps {
  onBackToHome: () => void;
  onGoToBuilder: (initialNoteMidi?: number) => void;
  isDark: boolean;
  setIsDark: React.Dispatch<React.SetStateAction<boolean>>;
  isMuted: boolean;
  setIsMuted: React.Dispatch<React.SetStateAction<boolean>>;
}

export const FingeringPageView: React.FC<FingeringPageViewProps> = ({
  onBackToHome,
  onGoToBuilder,
  isDark,
  setIsDark,
  isMuted,
  setIsMuted,
}) => {
  const [activeMidi, setActiveMidi] = useState<number | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'naturals' | 'accidentals'>('all');

  const notesList = Object.entries(NOTE_LABELS).map(([mStr, label]) => ({
    midi: Number(mStr),
    label,
    isSharp: label.includes('♯'),
  }));

  const filteredNotes = notesList.filter((n) => {
    if (filterType === 'naturals') return !n.isSharp;
    if (filterType === 'accidentals') return n.isSharp;
    return true;
  });

  const playNoteAudio = (midi: number) => {
    setActiveMidi(midi);
    sound.playNote(midi, '2n', isMuted);
    setTimeout(() => {
      setActiveMidi((curr) => (curr === midi ? null : curr));
    }, 600);
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 p-4 md:p-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Navigation & Action Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800 no-print">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToHome}
              className="px-3 py-2 bg-stone-200/70 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              Home
            </button>

            <div>
              <h1 className="font-serif-music text-2xl font-bold tracking-tight flex items-center gap-2">
                <Music className="w-5 h-5 text-amber-600 dark:text-amber-500" />
                6-Hole Fingering Positions
              </h1>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Standard C Major Chromatic Reference Guide (C5 to E6)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onGoToBuilder()}
              className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
            >
              <Music className="w-3.5 h-3.5" />
              Open Tab Builder
            </button>
            <button
              onClick={() => window.print()}
              className="px-3 py-2 bg-stone-200/70 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Chart
            </button>
            <button
              onClick={() => setIsMuted(!isMuted)}
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              className="p-2 rounded-xl text-stone-600 dark:text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800 transition"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsDark(!isDark)}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-xl text-stone-600 dark:text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800 transition"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Legend & Filter Controls */}
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
          {/* Visual Legend */}
          <div className="flex flex-wrap items-center gap-6 text-xs text-stone-600 dark:text-stone-300">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-stone-900 dark:bg-stone-100 inline-block"></span>
              <span className="font-medium">Covered Hole (Black)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full border-2 border-stone-700 dark:border-stone-300 bg-transparent inline-block"></span>
              <span className="font-medium">Open Hole (White)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full border-2 border-stone-700 dark:border-stone-300 bg-linear-to-r from-stone-900 from-50% to-transparent to-50% dark:from-stone-100 inline-block"></span>
              <span className="font-medium">Half-Hole (Split)</span>
            </div>
            <div className="flex items-center gap-1.5 text-stone-400 text-[11px]">
              <Info className="w-3.5 h-3.5" />
              <span>4 front holes in upper body + 2 thumb holes near mouthpiece</span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex bg-stone-100 dark:bg-stone-800 p-1 rounded-xl no-print">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                filterType === 'all'
                  ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-500'
              }`}
            >
              All (17)
            </button>
            <button
              onClick={() => setFilterType('naturals')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                filterType === 'naturals'
                  ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-500'
              }`}
            >
              Naturals (10)
            </button>
            <button
              onClick={() => setFilterType('accidentals')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                filterType === 'accidentals'
                  ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-500'
              }`}
            >
              Accidentals / Sharps (7)
            </button>
          </div>
        </div>

        {/* Full Grid of Fingering Positions */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredNotes.map((item) => {
            const isActive = activeMidi === item.midi;

            return (
              <div
                key={item.midi}
                onClick={() => playNoteAudio(item.midi)}
                className={`bg-white dark:bg-stone-900 border rounded-2xl p-4 flex flex-col items-center justify-between gap-3 cursor-pointer transition-all duration-200 shadow-xs hover:shadow-md hover:scale-[1.02] ${
                  isActive
                    ? 'border-orange-500 bg-orange-50/60 dark:bg-orange-950/30 ring-2 ring-orange-400'
                    : 'border-stone-200 dark:border-stone-800 hover:border-orange-400/80 dark:hover:border-orange-500/80'
                }`}
              >
                {/* Note Label */}
                <div className="flex items-center justify-between w-full">
                  <span className={`text-base font-bold font-serif-music ${item.isSharp ? 'text-orange-600 dark:text-orange-400' : 'text-stone-900 dark:text-stone-100'}`}>
                    {item.label}
                  </span>
                  <span className="text-[10px] text-stone-400 font-mono">
                    MIDI {item.midi}
                  </span>
                </div>

                {/* Fingering Icon */}
                <div className="py-2">
                  <OcarinaIcon
                    midi={item.midi}
                    size={62}
                    className={isActive ? 'text-orange-600 dark:text-orange-400' : 'text-stone-800 dark:text-stone-200'}
                  />
                </div>

                {/* Card Bottom Actions */}
                <div className="w-full flex items-center justify-between pt-2 border-t border-stone-100 dark:border-stone-800/80">
                  <span className="text-[10px] font-semibold text-stone-400 flex items-center gap-1">
                    <Volume2 className="w-3 h-3" />
                    Play
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onGoToBuilder(item.midi);
                    }}
                    className="text-[10px] font-bold text-orange-600 dark:text-orange-400 hover:underline"
                  >
                    + Add to Tab
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Practice Tip Section */}
        <div className="bg-orange-50/60 dark:bg-orange-950/20 border border-orange-200/80 dark:border-orange-900/40 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 no-print">
          <div className="space-y-1">
            <h3 className="font-serif-music text-lg font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-orange-600" />
              Need to write a custom score with these fingerings?
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-400">
              Open the Tab Builder to arrange your notes, adjust note durations, add lyrics, and export printable sheets.
            </p>
          </div>
          <button
            onClick={() => onGoToBuilder()}
            className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-bold transition shadow-sm whitespace-nowrap"
          >
            Go to Tab Builder
          </button>
        </div>

      </div>
    </div>
  );
};
