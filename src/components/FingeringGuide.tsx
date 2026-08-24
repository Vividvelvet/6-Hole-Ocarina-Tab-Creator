import React from 'react';
import { NOTE_LABELS, MIDI_MAP } from '../types';
import { OcarinaIcon } from './OcarinaIcon';
import { sound } from '../utils/sound';
import { X, Volume2 } from 'lucide-react';

interface FingeringGuideProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectNote?: (midi: number) => void;
}

export const FingeringGuide: React.FC<FingeringGuideProps> = ({ isOpen, onClose, onSelectNote }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs no-print">
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
          <div>
            <h3 className="text-xl font-bold font-serif-music text-stone-900 dark:text-stone-100">
              6-Hole Ocarina Fingering Chart
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              Standard 6-hole pendant ocarina tuning (C5 to E6). Click any note to test its pitch or insert it.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-6 text-xs text-stone-600 dark:text-stone-300 bg-stone-50 dark:bg-stone-800/50 p-3.5 rounded-2xl border border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-stone-900 dark:bg-stone-100 inline-block"></span>
            <span>Covered (black)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full border-2 border-stone-700 dark:border-stone-300 bg-transparent inline-block"></span>
            <span>Open (white)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full border-2 border-stone-700 dark:border-stone-300 bg-linear-to-r from-stone-900 from-50% to-transparent to-50% dark:from-stone-100 inline-block"></span>
            <span>Half-hole</span>
          </div>
          <div className="flex items-center gap-2 text-stone-400">
            <span>4 front + 2 thumb holes</span>
          </div>
        </div>

        {/* Grid of fingerings */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {Object.entries(NOTE_LABELS).map(([midiStr, label]) => {
            const midi = Number(midiStr);
            return (
              <div
                key={midi}
                onClick={() => {
                  sound.playNote(midi, '4n');
                  if (onSelectNote) onSelectNote(midi);
                }}
                className="group flex flex-col items-center justify-between p-3 bg-stone-50 dark:bg-stone-800/40 hover:bg-orange-50 dark:hover:bg-orange-950/20 border border-stone-200 dark:border-stone-800 hover:border-orange-400 dark:hover:border-orange-600/50 rounded-2xl transition cursor-pointer"
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="font-bold text-sm text-stone-800 dark:text-stone-200 group-hover:text-orange-600 dark:group-hover:text-orange-400">
                    {label}
                  </span>
                  <Volume2 className="w-3.5 h-3.5 text-stone-300 group-hover:text-orange-500 transition" />
                </div>
                <div className="my-1 py-1 text-stone-800 dark:text-stone-200 group-hover:text-orange-600">
                  <OcarinaIcon midi={midi} size={42} />
                </div>
                <span className="text-[10px] text-stone-400 font-mono mt-1">MIDI {midi}</span>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-xl text-xs font-semibold hover:opacity-90 transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
