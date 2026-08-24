import React from 'react';
import { SavedSongEntry } from '../utils/storage';
import { X, FolderOpen, Trash2, Plus, Clock, Music } from 'lucide-react';

interface SavedSongsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedSongs: SavedSongEntry[];
  currentSongId?: string;
  onLoadSong: (entry: SavedSongEntry) => void;
  onDeleteSong: (id: string) => void;
  onNewSong: () => void;
}

export const SavedSongsModal: React.FC<SavedSongsModalProps> = ({
  isOpen,
  onClose,
  savedSongs,
  currentSongId,
  onLoadSong,
  onDeleteSong,
  onNewSong,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs no-print">
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-serif-music text-stone-900 dark:text-stone-100">
                My Saved Songs Library
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {savedSongs.length} {savedSongs.length === 1 ? 'song' : 'songs'} saved in your workspace
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onNewSong();
                onClose();
              }}
              className="px-3.5 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition"
            >
              <Plus className="w-4 h-4" />
              New Score
            </button>
            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Song List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {savedSongs.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-stone-100 dark:bg-stone-800 text-stone-400 mx-auto flex items-center justify-center">
                <Music className="w-6 h-6" />
              </div>
              <h4 className="text-base font-semibold text-stone-800 dark:text-stone-200">No saved songs yet</h4>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Compose your tablature on the sheet and click the <strong>"Save Song"</strong> button in the left panel to save it into your permanent library.
              </p>
            </div>
          ) : (
            savedSongs.map((entry) => {
              const isCurrent = currentSongId === entry.id;
              const formattedDate = new Date(entry.updatedAt).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div
                  key={entry.id}
                  className={`p-4 rounded-2xl border transition flex items-center justify-between gap-4 ${
                    isCurrent
                      ? 'bg-orange-50/70 dark:bg-orange-950/20 border-orange-300 dark:border-orange-800/60 ring-1 ring-orange-400/30'
                      : 'bg-stone-50 dark:bg-stone-800/40 hover:bg-stone-100/80 dark:hover:bg-stone-800/80 border-stone-200 dark:border-stone-800'
                  }`}
                >
                  <div
                    onClick={() => {
                      onLoadSong(entry);
                      onClose();
                    }}
                    className="flex-1 cursor-pointer min-w-0"
                  >
                    <div className="flex items-center gap-2">
                      <h4 className="font-serif-music text-lg font-bold text-stone-900 dark:text-stone-100 truncate">
                        {entry.title || 'Untitled Melody'}
                      </h4>
                      {isCurrent && (
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-orange-600 text-white">
                          Active
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500 dark:text-stone-400 mt-1">
                      {entry.composer && <span className="italic">{entry.composer}</span>}
                      {entry.composer && <span>&bull;</span>}
                      <span>{entry.noteCount} notes</span>
                      <span>&bull;</span>
                      <span>{entry.meta.bpm || 120} BPM</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1 text-[11px] text-stone-400">
                        <Clock className="w-3 h-3" />
                        {formattedDate}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        onLoadSong(entry);
                        onClose();
                      }}
                      className="px-3 py-1.5 bg-stone-900 dark:bg-stone-100 hover:opacity-90 text-white dark:text-stone-900 rounded-xl text-xs font-semibold transition"
                    >
                      Open
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete "${entry.title}" from library?`)) {
                          onDeleteSong(entry.id);
                        }
                      }}
                      className="p-2 text-stone-400 hover:text-red-600 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/30 transition"
                      title="Delete song"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-50 dark:bg-stone-800/50 border-t border-stone-200 dark:border-stone-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-stone-200 dark:bg-stone-700 hover:bg-stone-300 dark:hover:bg-stone-600 text-stone-800 dark:text-stone-200 rounded-xl text-xs font-semibold transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
