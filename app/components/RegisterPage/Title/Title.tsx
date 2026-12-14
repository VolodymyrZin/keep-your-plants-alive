import css from './Title.module.css';
export default function Title() {
  return (
    <section className={css.titleSection}>
      <div className="container">
        <h1 className={css.title}>Create your account</h1>
        <span className={css.text}>
          Start tracking your plants in less than a minute.
        </span>
      </div>
    </section>
  );
}
