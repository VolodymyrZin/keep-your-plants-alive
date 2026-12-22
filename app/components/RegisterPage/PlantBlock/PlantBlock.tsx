import css from './PlantBlock.module.css';
import Image from 'next/image';
export default function PlantBlock() {
  return (
    <section className={css.plantBlockSection}>
      <div className="container">
        <div className={css.imageWrapper}>
          <Image
            src="/images/register-desk.avif"
            width={357}
            height={295}
            loading="eager"
            alt="Plant image"
            className={css.image}
          />
        </div>
      </div>
    </section>
  );
}
