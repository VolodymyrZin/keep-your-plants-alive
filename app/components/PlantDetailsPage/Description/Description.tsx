import css from './Description.module.css';
export default function Description() {
  return (
    <section className={css.descriptionSection}>
      <div className="container">
        <p className={css.descriptionText}>
          Commonly known as the Swiss Cheese Plant, the Monstera Deliciosa is an
          iconic tropical perennial that has graced interior spaces since the
          mid-20th century. Native to the rainforests of Southern Mexico and
          Central America, it is prized for its dramatic, heart-shaped leaves
          that develop natural holes (fenestrations) as the plant matures. It
          serves not just as a plant, but as a living piece of architectural
          art.
        </p>
      </div>
    </section>
  );
}
