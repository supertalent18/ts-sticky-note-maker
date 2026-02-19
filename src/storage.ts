import type { Note, NoteColor } from './types';
import { NOTE_COLORS } from './types';

const STORAGE_KEY = 'sticky-notes-data';

function isValidNoteColor(c: string): c is NoteColor {
  return NOTE_COLORS.includes(c as NoteColor);
}

function validateNote(raw: unknown): Note | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;
  const id = typeof o.id === 'string' ? o.id : null;
  const color = typeof o.color === 'string' && isValidNoteColor(o.color) ? o.color : 'yellow';
  if (!id) return null;
  const x = typeof o.x === 'number' ? o.x : 0;
  const y = typeof o.y === 'number' ? o.y : 0;
  const width = typeof o.width === 'number' && o.width >= 80 ? o.width : 200;
  const height = typeof o.height === 'number' && o.height >= 80 ? o.height : 180;
  const text = typeof o.text === 'string' ? o.text : '';
  const zIndex = typeof o.zIndex === 'number' ? o.zIndex : 0;
  return { id, x, y, width, height, text, color, zIndex };
}

export function loadNotesFromStorage(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const result: Note[] = [];
    for (const item of parsed) {
      const note = validateNote(item);
      if (note) result.push(note);
    }
    return result;
  } catch {
    return [];
  }
}

export function saveNotesToStorage(notes: Note[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // ignore quota or other storage errors
  }
}
