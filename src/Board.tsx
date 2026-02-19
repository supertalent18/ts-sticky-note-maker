import { useCallback, useRef, useState } from 'react';
import type { Note as NoteType } from './types';
import { Note } from './Note';
import { TrashZone } from './TrashZone';
import styles from './Board.module.css';

interface BoardProps {
  notes: NoteType[];
  onAddNote: (x: number, y: number) => void;
  onUpdateNote: (id: string, patch: Partial<NoteType>) => void;
  onRemoveNote: (id: string) => void;
  onBringToFront: (id: string) => void;
  onSaveToApi: () => Promise<void>;
}

const INITIAL_ADD_OFFSET = { x: 80, y: 120 };

export function Board({
  notes,
  onAddNote,
  onUpdateNote,
  onRemoveNote,
  onBringToFront,
  onSaveToApi,
}: BoardProps) {
  const [isOverTrash, setIsOverTrash] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);

  const handleAddClick = useCallback(() => {
    onAddNote(INITIAL_ADD_OFFSET.x, INITIAL_ADD_OFFSET.y);
  }, [onAddNote]);

  const handleBoardDoubleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target !== e.currentTarget) return;
      const board = boardRef.current;
      if (!board) return;
      const rect = board.getBoundingClientRect();
      const x = e.clientX - rect.left - 100;
      const y = e.clientY - rect.top - 90;
      onAddNote(Math.max(0, x), Math.max(0, y));
    },
    [onAddNote]
  );

  const handleSaveClick = useCallback(async () => {
    setIsSaving(true);
    try {
      await onSaveToApi();
    } finally {
      setIsSaving(false);
    }
  }, [onSaveToApi]);

  return (
    <div
      ref={boardRef}
      className={styles.board}
      onDoubleClick={handleBoardDoubleClick}
    >
      <div className={styles.toolbar}>
        <button
          type="button"
          className={styles.addButton}
          onClick={handleAddClick}
          aria-label="Add note"
        >
          + Add note
        </button>
        <button
          type="button"
          className={styles.saveButton}
          onClick={handleSaveClick}
          disabled={isSaving}
          aria-label="Save to server"
        >
          {isSaving ? 'Saving…' : 'Save to server'}
        </button>
        <span className={styles.hint}>
          Double‑click board to add note · Drag to trash to delete
        </span>
      </div>

      {notes.map((note) => (
        <Note
          key={note.id}
          note={note}
          onUpdate={onUpdateNote}
          onRemove={onRemoveNote}
          onBringToFront={onBringToFront}
          isOverTrash={isOverTrash}
          onDragOverTrash={setIsOverTrash}
        />
      ))}

      <TrashZone isHighlighted={isOverTrash} />
    </div>
  );
}
