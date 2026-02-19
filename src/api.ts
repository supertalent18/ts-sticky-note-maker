import type { Note } from './types';

const MOCK_DELAY_MS = 300;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function saveNotesToApi(notes: Note[]): Promise<void> {
  await delay(MOCK_DELAY_MS);
  // Mock: in a real app this would POST to a REST endpoint
  console.log('[API mock] Saved notes:', notes.length);
}

export async function loadNotesFromApi(): Promise<Note[]> {
  await delay(MOCK_DELAY_MS);
  // Mock: in a real app this would GET from a REST endpoint
  return [];
}
