import React from 'react';
import { Music, BookOpen, Sparkles, Volume2, ArrowRight, Sun, Moon, Library } from 'lucide-react';
import { OcarinaIcon } from './OcarinaIcon';

interface HomePageProps {
  onSelectView: (view: 'builder' | 'fingering') => void;
  savedCount: number;
  onOpenLibrary: () => void;
  isDark: boolean;
  setIsDark: React.Dispatch<React.SetStateAction<boolean>>;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectView,
  savedCount,
  onOpenLibrary,
  isDark,
  setIsDark,
}) => {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col justify-between p-6 md:p-10 transition-colors duration-300">
      {/* Top Navigation */}
      <header className="max-w-6xl w-full mx-auto flex items-center justify-between py-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-orange-600 flex items-center justify-center text-white shadow-md shadow-orange-600/20">
            <Music className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif-music text-xl font-bold tracking-tight">Ocarina Studio Pro</h1>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 font-medium">6-Hole Pendant Suite</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {savedCount > 0 && (
            <button
              onClick={onOpenLibrary}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-stone-200/80 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700 transition flex items-center gap-1.5"
            >
              <Library className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
              <span>Library ({savedCount})</span>
            </button>
          )}
          <button
            onClick={() => setIsDark(!isDark)}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2.5 rounded-xl text-stone-600 dark:text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800 transition"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-5xl w-full mx-auto my-auto py-10 space-y-12">
        {/* Title & Introduction */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 border border-orange-200/60 dark:border-orange-900/50">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive 6-Hole Ocarina Platform</span>
          </div>
          <h2 className="font-serif-music text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
            Learn, Compose, & Play.
          </h2>
          <p className="text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Select a mode below to start creating customized ocarina tablature or explore the comprehensive chromatic fingering guide.
          </p>
        </div>

        {/* Two Main Option Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {/* Card 1: Tab Builder */}
          <div
            onClick={() => onSelectView('builder')}
            className="group relative bg-white dark:bg-stone-900 border-2 border-stone-200/80 dark:border-stone-800 hover:border-orange-500 dark:hover:border-orange-500 rounded-3xl p-8 cursor-pointer shadow-xl hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                  <Music className="w-7 h-7" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
                  Composer Mode
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-music text-2xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                  Tab Builder & Editor
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  Compose melodies note-by-note with accurate 6-hole fingerings, duration controls, live audio playback, tempo sliders, MIDI import, and print-ready PDF export.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 text-[11px] font-medium text-stone-500 dark:text-stone-400">
                <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800/80">Audio Synth</span>
                <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800/80">MIDI Import</span>
                <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800/80">PDF Printing</span>
                <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800/80">Lyrics Track</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between text-orange-600 dark:text-orange-400 font-bold text-sm">
              <span>Open Tab Builder</span>
              <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-950/60 flex items-center justify-center group-hover:translate-x-1.5 transition-transform duration-200">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Card 2: Fingering Positions Reference */}
          <div
            onClick={() => onSelectView('fingering')}
            className="group relative bg-white dark:bg-stone-900 border-2 border-stone-200/80 dark:border-stone-800 hover:border-amber-500 dark:hover:border-amber-500 rounded-3xl p-8 cursor-pointer shadow-xl hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-600 group-hover:text-white transition-all duration-300">
                  <BookOpen className="w-7 h-7" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
                  Reference Guide
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-music text-2xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  Fingering Positions Chart
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  Browse the complete chromatic fingering chart from C5 to E6. Hear every pitch synthesized live, inspect hole positions, and study full-hole and half-hole fingerings.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 text-[11px] font-medium text-stone-500 dark:text-stone-400">
                <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800/80">C5 to E6 Range</span>
                <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800/80">Audio Pitch Sample</span>
                <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800/80">Half-Hole Guides</span>
                <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800/80">Accidentals</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between text-amber-600 dark:text-amber-400 font-bold text-sm">
              <span>View Fingering Chart</span>
              <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center group-hover:translate-x-1.5 transition-transform duration-200">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Reference Mini Preview Row */}
        <div className="bg-white/60 dark:bg-stone-900/60 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800/80 rounded-2xl p-4 md:p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-orange-600" />
            <div>
              <p className="text-xs font-bold text-stone-900 dark:text-stone-100">Standard 6-Hole Pendant Tuning (C Major)</p>
              <p className="text-[11px] text-stone-500">4 front finger holes + 2 thumb holes</p>
            </div>
          </div>

          <div className="flex items-center gap-4 overflow-x-auto py-1">
            {[60, 62, 64, 65, 67, 69, 71, 72].map((midi) => {
              const notes = ['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6'];
              const noteName = notes[[60, 62, 64, 65, 67, 69, 71, 72].indexOf(midi)];
              return (
                <div key={midi} className="flex flex-col items-center gap-1">
                  <OcarinaIcon midi={midi} size={28} className="text-stone-800 dark:text-stone-200" />
                  <span className="text-[10px] font-bold text-stone-500">{noteName}</span>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl w-full mx-auto text-center py-4 border-t border-stone-200/60 dark:border-stone-800/60">
        <p className="text-xs text-stone-500 dark:text-stone-400">
          Ocarina Studio Pro &bull; Dedicated 6-hole pendant ocarina tools for home and personal practice
        </p>
      </footer>
    </div>
  );
};
