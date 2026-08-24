import { SongMetadata, OcarinaNote } from '../types';

export interface SavedSongEntry {
  id: string;
  title: string;
  composer: string;
  year: string;
  noteCount: number;
  updatedAt: number;
  meta: SongMetadata;
  song: OcarinaNote[];
}

const STORAGE_KEY = 'ocarina_saved_songs_library';
const CURRENT_SONG_KEY = 'ocarina_studio_current_active';

export function getSavedSongs(): SavedSongEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSongToLibrary(meta: SongMetadata, song: OcarinaNote[], existingId?: string): SavedSongEntry {
  const songs = getSavedSongs();
  const title = meta.title.trim() || 'Untitled Melody';
  const id = existingId || 'song_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);

  const newEntry: SavedSongEntry = {
    id,
    title,
    composer: meta.composer.trim(),
    year: meta.year.trim(),
    noteCount: song.length,
    updatedAt: Date.now(),
    meta: { ...meta, title },
    song,
  };

  const existingIndex = songs.findIndex((s) => s.id === id);
  let updatedList: SavedSongEntry[];

  if (existingIndex >= 0) {
    updatedList = [...songs];
    updatedList[existingIndex] = newEntry;
  } else {
    updatedList = [newEntry, ...songs];
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
  return newEntry;
}

export function deleteSongFromLibrary(id: string): SavedSongEntry[] {
  const songs = getSavedSongs();
  const updated = songs.filter((s) => s.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function saveCurrentDraft(meta: SongMetadata, song: OcarinaNote[]) {
  try {
    localStorage.setItem(CURRENT_SONG_KEY, JSON.stringify({ meta, song }));
  } catch {
    // ignore
  }
}

export function loadCurrentDraft(): { meta: SongMetadata; song: OcarinaNote[] } | null {
  try {
    const raw = localStorage.getItem(CURRENT_SONG_KEY) || localStorage.getItem('ocarina_ultimate_pro') || localStorage.getItem('ocarina_final_v1');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return {
        meta: { title: '', composer: '', year: '2024', bpm: 120, cols: 8, tabScale: 85 },
        song: parsed,
      };
    }
    if (parsed.song && Array.isArray(parsed.song)) {
      return {
        meta: parsed.meta || { title: '', composer: '', year: '2024', bpm: 120, cols: 8, tabScale: 85 },
        song: parsed.song,
      };
    }
    return null;
  } catch {
    return null;
  }
}
