import css from './Description.module.css';
export interface DescriptionProps {
  description: string;
}
export default function Description({ description }: DescriptionProps) {
  return (
    <section className={css.descriptionSection}>
      <div className="container">
        <p className={css.descriptionText}>{description}</p>
      </div>
    </section>
  );
}
