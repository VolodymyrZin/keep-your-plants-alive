import css from './EmptyState.module.css';

export default function EmptyState() {
  return (
    <div className={css.emptyStateWrapper}>
      <svg width={192} height={192} fill="#fff" className={css.emptyStateIcon}>
        <use href="/sprite.svg#icon-flowerPot" />
      </svg>
      <h2 className={css.emptyStateTitle}>Your garden is empty</h2>
      <p className={css.emptyStateText}>
        Add your first plant and start tracking care.
      </p>
      <button type="button" className={css.addPlantBtn}>
        + Add plant
      </button>
    </div>
  );
}
