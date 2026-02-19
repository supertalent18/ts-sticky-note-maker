import styles from './TrashZone.module.css';

interface TrashZoneProps {
  isHighlighted: boolean;
}

export function TrashZone({ isHighlighted }: TrashZoneProps) {
  return (
    <div
      className={`${styles.zone} ${isHighlighted ? styles.highlight : ''}`}
      data-trash-zone
      aria-label="Trash – drag a note here to delete"
    >
      <span className={styles.icon} aria-hidden>
        🗑
      </span>
    </div>
  );
}
