import { useCallback, useEffect, useState } from 'react';
import type { Note, NoteColor } from './types';
import {
  DEFAULT_NOTE_HEIGHT,
  DEFAULT_NOTE_WIDTH,
  NOTE_COLORS,
} from './types';
import { loadNotesFromStorage, saveNotesToStorage } from './storage';
import { saveNotesToApi } from './api';

function generateId(): string {
  return `note-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function nextColor(notes: Note[]): NoteColor {
  const used = new Set(notes.map((n) => n.color));
  return NOTE_COLORS.find((c) => !used.has(c)) ?? 'yellow';
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(loadNotesFromStorage);

  useEffect(() => {
    saveNotesToStorage(notes);
  }, [notes]);

  const addNote = useCallback((x: number, y: number) => {
    setNotes((prev) => {
      const maxZ = prev.length
        ? Math.max(...prev.map((n) => n.zIndex), 0)
        : 0;
      const color = nextColor(prev);
      const note: Note = {
        id: generateId(),
        x,
        y,
        width: DEFAULT_NOTE_WIDTH,
        height: DEFAULT_NOTE_HEIGHT,
        text: '',
        color,
        zIndex: maxZ + 1,
      };
      return [...prev, note];
    });
  }, []);

  const updateNote = useCallback((id: string, patch: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...patch } : n))
    );
  }, []);

  const removeNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const bringToFront = useCallback((id: string) => {
    setNotes((prev) => {
      const maxZ = Math.max(...prev.map((n) => n.zIndex));
      return prev.map((n) =>
        n.id === id ? { ...n, zIndex: maxZ + 1 } : n
      );
    });
  }, []);

  const saveToApi = useCallback(async () => {
    await saveNotesToApi(notes);
  }, [notes]);

  return {
    notes,
    addNote,
    updateNote,
    removeNote,
    bringToFront,
    saveToApi,
  };
}
