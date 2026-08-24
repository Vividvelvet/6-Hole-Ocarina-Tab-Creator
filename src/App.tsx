import { useState, useEffect } from 'react';
import * as Tone from 'tone';
import { SongMetadata, OcarinaNote } from './types';
import { Toolbar } from './components/Toolbar';
import { SheetCanvas } from './components/SheetCanvas';
import { FingeringGuide } from './components/FingeringGuide';
import { SavedSongsModal } from './components/SavedSongsModal';
import { HomePage } from './components/HomePage';
import { FingeringPageView } from './components/FingeringPageView';
import { 
  getSavedSongs, 
  saveSongToLibrary, 
  deleteSongFromLibrary, 
  saveCurrentDraft, 
  loadCurrentDraft,
  SavedSongEntry 
} from './utils/storage';
import { sound } from './utils/sound';

type ActiveView = 'home' | 'builder' | 'fingering';

export default function App() {
  const [currentView, setCurrentView] = useState<ActiveView>('home');
  const [song, setSong] = useState<OcarinaNote[]>([]);
  const [meta, setMeta] = useState<SongMetadata>({
    title: 'Untitled Melody',
    composer: '',
    year: '2024',
    bpm: 120,
    cols: 8,
    tabScale: 85,
  });

  const [activeSongId, setActiveSongId] = useState<string | undefined>(undefined);
  const [savedSongs, setSavedSongs] = useState<SavedSongEntry[]>([]);
  const [isLibraryOpen, setIsLibraryOpen] = useState<boolean>(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  const [isDark, setIsDark] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showLyrics, setShowLyrics] = useState<boolean>(false);
  const [playingIdx, setPlayingIdx] = useState<number>(-1);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);

  // Initial load from storage library or draft
  useEffect(() => {
    const library = getSavedSongs();
    setSavedSongs(library);

    const draft = loadCurrentDraft();
    if (draft && draft.song && draft.song.length > 0) {
      setSong(draft.song);
      setMeta(draft.meta);
    } else if (library.length > 0) {
      const latest = library[0];
      setSong(latest.song);
      setMeta(latest.meta);
      setActiveSongId(latest.id);
    }

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  // Save active work draft automatically
  useEffect(() => {
    if (song.length > 0) {
      saveCurrentDraft(meta, song);
    }
  }, [meta, song]);

  const handleSaveToLibrary = () => {
    const saved = saveSongToLibrary(meta, song, activeSongId);
    setActiveSongId(saved.id);
    setSavedSongs(getSavedSongs());
    setSaveFeedback('Saved!');
    setTimeout(() => setSaveFeedback(null), 2000);
  };

  const handleLoadFromLibrary = (entry: SavedSongEntry) => {
    setActiveSongId(entry.id);
    setMeta(entry.meta);
    setSong(entry.song);
    setCurrentView('builder');
  };

  const handleDeleteFromLibrary = (id: string) => {
    const updated = deleteSongFromLibrary(id);
    setSavedSongs(updated);
    if (activeSongId === id) {
      setActiveSongId(undefined);
    }
  };

  const handleNewScore = () => {
    if (song.length > 0) {
      handleSaveToLibrary();
    }
    setActiveSongId(undefined);
    setMeta({
      title: 'Untitled Melody',
      composer: '',
      year: '2024',
      bpm: 120,
      cols: 8,
      tabScale: 85,
    });
    setSong([]);
  };

  const togglePlayback = async () => {
    if (playingIdx !== -1) {
      sound.stopAll();
      setPlayingIdx(-1);
      return;
    }

    if (song.length === 0) return;

    try {
      await sound.startAudioContext();
      Tone.Transport.stop();
      Tone.Transport.cancel();
      Tone.Transport.bpm.value = meta.bpm;

      let scheduledTime = 0;
      song.forEach((note, idx) => {
        Tone.Transport.schedule(() => {
          setPlayingIdx(idx);
          sound.playNote(note.midi, note.duration, isMuted);
        }, scheduledTime);

        const durationSeconds = Tone.Time(note.duration).toSeconds();
        scheduledTime += durationSeconds;
      });

      Tone.Transport.schedule(() => {
        setPlayingIdx(-1);
        Tone.Transport.stop();
      }, scheduledTime);

      Tone.Transport.start();
    } catch (err) {
      console.warn('Playback sequence error:', err);
      setPlayingIdx(-1);
    }
  };

  const handleAddNote = (midi: number) => {
    sound.playNote(midi, '4n', isMuted);
    setSong((prev) => [
      ...prev,
      {
        id: Math.random().toString(36).substring(2, 9),
        midi: Number(midi),
        duration: '4n',
        lyric: '',
      },
    ]);
  };

  return (
    <div className={isDark ? 'dark' : ''}>
      {currentView === 'home' && (
        <HomePage
          onSelectView={(view) => setCurrentView(view)}
          savedCount={savedSongs.length}
          onOpenLibrary={() => setIsLibraryOpen(true)}
          isDark={isDark}
          setIsDark={setIsDark}
        />
      )}

      {currentView === 'fingering' && (
        <FingeringPageView
          onBackToHome={() => setCurrentView('home')}
          onGoToBuilder={(midi) => {
            if (midi !== undefined) {
              handleAddNote(midi);
            }
            setCurrentView('builder');
          }}
          isDark={isDark}
          setIsDark={setIsDark}
          isMuted={isMuted}
          setIsMuted={setIsMuted}
        />
      )}

      {currentView === 'builder' && (
        <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 p-4 lg:p-8 transition-colors duration-300">
          <div className="max-w-[1500px] mx-auto grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Sidebar Toolbar */}
            <div className="lg:col-span-3 no-print">
              <Toolbar
                meta={meta}
                setMeta={setMeta}
                song={song}
                setSong={setSong}
                isPlaying={playingIdx !== -1}
                onTogglePlay={togglePlayback}
                isDark={isDark}
                setIsDark={setIsDark}
                isMuted={isMuted}
                setIsMuted={setIsMuted}
                showLyrics={showLyrics}
                setShowLyrics={setShowLyrics}
                onOpenGuide={() => setIsGuideOpen(true)}
                onAddNote={handleAddNote}
                onSaveToLibrary={handleSaveToLibrary}
                onOpenLibrary={() => setIsLibraryOpen(true)}
                onNewScore={handleNewScore}
                onGoToHome={() => setCurrentView('home')}
                saveFeedback={saveFeedback}
              />
            </div>

            {/* Right Sheet Canvas */}
            <div className="lg:col-span-9">
              <SheetCanvas
                song={song}
                setSong={setSong}
                meta={meta}
                setMeta={setMeta}
                playingIdx={playingIdx}
                showLyrics={showLyrics}
                onAddNote={handleAddNote}
                onOpenGuide={() => setIsGuideOpen(true)}
              />
            </div>
          </div>

          {/* Fingering Reference Chart Modal */}
          <FingeringGuide
            isOpen={isGuideOpen}
            onClose={() => setIsGuideOpen(false)}
            onSelectNote={(midi) => {
              handleAddNote(midi);
            }}
          />
        </div>
      )}

      {/* Saved Songs Library Modal */}
      <SavedSongsModal
        isOpen={isLibraryOpen}
        onClose={() => setIsLibraryOpen(false)}
        savedSongs={savedSongs}
        currentSongId={activeSongId}
        onLoadSong={handleLoadFromLibrary}
        onDeleteSong={handleDeleteFromLibrary}
        onNewSong={() => {
          handleNewScore();
          setCurrentView('builder');
        }}
      />
    </div>
  );
}
