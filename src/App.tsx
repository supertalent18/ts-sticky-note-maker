import { Board } from './Board';
import { useNotes } from './useNotes';

export default function App() {
  const {
    notes,
    addNote,
    updateNote,
    removeNote,
    bringToFront,
    saveToApi,
  } = useNotes();

  return (
    <Board
      notes={notes}
      onAddNote={addNote}
      onUpdateNote={updateNote}
      onRemoveNote={removeNote}
      onBringToFront={bringToFront}
      onSaveToApi={saveToApi}
    />
  );
}
