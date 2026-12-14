import css from './Title.module.css';
export default function Title() {
  return (
    <section className={css.titleSection}>
      <div className="container">
        <h1 className={css.title}>Welcome back</h1>
        <span className={css.text}>Log in to check on your plants.</span>
      </div>
    </section>
  );
}
