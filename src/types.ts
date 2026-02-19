export interface Note {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  color: NoteColor;
  zIndex: number;
}

export type NoteColor =
  | 'yellow'
  | 'pink'
  | 'green'
  | 'blue'
  | 'lavender'
  | 'orange';

export const NOTE_COLORS: NoteColor[] = [
  'yellow',
  'pink',
  'green',
  'blue',
  'lavender',
  'orange',
];

export const DEFAULT_NOTE_WIDTH = 200;
export const DEFAULT_NOTE_HEIGHT = 180;
export const MIN_NOTE_WIDTH = 120;
export const MIN_NOTE_HEIGHT = 100;
