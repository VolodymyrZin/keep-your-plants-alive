import Link from 'next/link';
import css from './Logo.module.css';
export type LogoVariant = 'header' | 'footer';
interface LogoProps {
  variant: LogoVariant;
}
export default function Logo({ variant }: LogoProps) {
  return (
    <Link href="/" className={css.logo}>
      <span
        className={`${css.logoText} ${variant === 'header' ? css.headerSize : css.footerSize}`}
      >
        Keep your plants alive
      </span>
    </Link>
  );
}
