import css from './Names.module.css';
export interface NamesProps {
  commonName: string;
  scientificName: string;
}
export default function Names({ commonName, scientificName }: NamesProps) {
  return (
    <section className={css.namesSection}>
      <div className="container">
        <h1 className={css.commonName}>{commonName}</h1>
        <span className={css.scientificName}>{scientificName}</span>
      </div>
    </section>
  );
}
