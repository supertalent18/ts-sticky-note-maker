import { useCallback, useEffect, useRef, useState } from 'react';
import type { Note as NoteType, NoteColor } from './types';
import { NOTE_COLORS } from './types';
import { MIN_NOTE_HEIGHT, MIN_NOTE_WIDTH } from './types';
import styles from './Note.module.css';

interface NoteProps {
  note: NoteType;
  onUpdate: (id: string, patch: Partial<NoteType>) => void;
  onRemove: (id: string) => void;
  onBringToFront: (id: string) => void;
  isOverTrash: boolean;
  onDragOverTrash: (over: boolean) => void;
}

export function Note({
  note,
  onUpdate,
  onRemove,
  onBringToFront,
  isOverTrash,
  onDragOverTrash,
}: NoteProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef({ x: 0, y: 0 });
  const resizeStartRef = useRef({ width: 0, height: 0, x: 0, y: 0 });

  const handlePointerDownMove = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      dragStartRef.current = { x: note.x, y: note.y };
      setDragOffset({ x: e.clientX - note.x, y: e.clientY - note.y });
      setIsDragging(true);
    },
    [note.x, note.y]
  );

  const handlePointerDownResize = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      resizeStartRef.current = {
        width: note.width,
        height: note.height,
        x: e.clientX,
        y: e.clientY,
      };
      setIsResizing(true);
    },
    [note.width, note.height]
  );

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (isDragging) {
        const x = e.clientX - dragOffset.x;
        const y = e.clientY - dragOffset.y;
        onUpdate(note.id, { x, y });
        const trashEl = document.querySelector('[data-trash-zone]');
        if (trashEl) {
          const rect = trashEl.getBoundingClientRect();
          const over =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;
          onDragOverTrash(over);
        }
      }
      if (isResizing) {
        const { width, height, x: startX, y: startY } = resizeStartRef.current;
        const dw = e.clientX - startX;
        const dh = e.clientY - startY;
        onUpdate(note.id, {
          width: Math.max(MIN_NOTE_WIDTH, width + dw),
          height: Math.max(MIN_NOTE_HEIGHT, height + dh),
        });
      }
    },
    [
      isDragging,
      isResizing,
      dragOffset,
      note.id,
      onUpdate,
      onDragOverTrash,
    ]
  );

  const handlePointerUp = useCallback(
    (e: PointerEvent) => {
      (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
      if (isDragging) {
        const wasClick =
          dragStartRef.current.x === note.x && dragStartRef.current.y === note.y;
        if (wasClick) onBringToFront(note.id);
        setIsDragging(false);
        onDragOverTrash(false);
        const trashEl = document.querySelector('[data-trash-zone]');
        if (trashEl) {
          const rect = trashEl.getBoundingClientRect();
          const over =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;
          if (over) onRemove(note.id);
        }
      }
      if (isResizing) setIsResizing(false);
    },
    [isDragging, isResizing, note.id, note.x, note.y, onRemove, onDragOverTrash, onBringToFront]
  );

  useEffect(() => {
    if (!isDragging && !isResizing) return;
    const onMove = (e: PointerEvent) => handlePointerMove(e);
    const onUp = (e: PointerEvent) => handlePointerUp(e);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [isDragging, isResizing, handlePointerMove, handlePointerUp]);

  const handleColorSelect = useCallback(
    (color: NoteColor) => {
      onUpdate(note.id, { color });
    },
    [note.id, onUpdate]
  );

  const className = [
    styles.note,
    isDragging && styles.dragging,
    isResizing && styles.resizing,
    isOverTrash && styles.dragging,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={className}
      data-note-id={note.id}
      data-color={note.color}
      style={{
        left: note.x,
        top: note.y,
        width: note.width,
        height: note.height,
        zIndex: note.zIndex,
      }}
      onPointerDown={handlePointerDownMove}
    >
      <div className={styles.colorStrip} onClick={(e) => e.stopPropagation()}>
        {NOTE_COLORS.map((c) => (
          <button
            key={c}
            type="button"
            className={styles.colorDot}
            data-color={c}
            aria-label={`Color ${c}`}
            onClick={(e) => {
              e.stopPropagation();
              handleColorSelect(c);
            }}
            data-active={c === note.color ? 'true' : undefined}
            title={c}
          />
        ))}
      </div>
      <textarea
        className={styles.textArea}
        value={note.text}
        placeholder="Write a note..."
        onChange={(e) => onUpdate(note.id, { text: e.target.value })}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      />
      <div
        className={styles.resizeHandle}
        onPointerDown={handlePointerDownResize}
        aria-label="Resize note"
      />
    </div>
  );
}

