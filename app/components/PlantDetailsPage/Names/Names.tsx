import css from './Names.module.css';
export default function Names() {
  return (
    <section className={css.namesSection}>
      <div className="container">
        <h1 className={css.commonName}>Monstera Deliciosa</h1>
        <span className={css.scientificName}>Monstera deliciosa Liebm.</span>
      </div>
    </section>
  );
}
