import css from './HeroPhoto.module.css';
import Image from 'next/image';
export interface HeroPhotoProps {
  photoUrl: string;
}
export default function HeroPhoto({ photoUrl }: HeroPhotoProps) {
  return (
    <section className={css.heroPhotoSection}>
      <div className="container">
        <div className={css.imgWrapper}>
          <Image
            src={photoUrl}
            width={335}
            height={335}
            alt="Hero photo"
            preload
            className={css.image}
          />
        </div>
      </div>
    </section>
  );
}
