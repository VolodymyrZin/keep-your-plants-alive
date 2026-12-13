import css from './HeroPhoto.module.css';
import Image from 'next/image';
export default function HeroPhoto() {
  return (
    <section className={css.heroPhotoSection}>
      <div className="container">
        <div className={css.imgWrapper}>
          <Image
            src="/images/plant.avif"
            width={335}
            height={335}
            alt="Plant image"
            className={css.image}
          />
        </div>
      </div>
    </section>
  );
}
