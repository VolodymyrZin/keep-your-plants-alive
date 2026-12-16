import css from './EmptyState.module.css';

export default function EmptyState() {
  return (
    <section className={css.plantsListSection}>
      <div className="container">
        <div>
          <h1></h1>
          <p></p>
        </div>
        <div>
          <input type="text" />
          <button type="button">Filters</button>
        </div>
        <div>
          <ul>
            <li></li>
            <li></li>
          </ul>
          <button type="button">Filters</button>
        </div>
      </div>
    </section>
  );
}
