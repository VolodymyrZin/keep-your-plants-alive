import Logo from '../Logo/Logo';
import css from './Footer.module.css';
export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className="container">
        <div className={css.footerContainer}>
          <Logo variant="footer" />
          <span className={css.footerText}>
            &copy; {new Date().getFullYear()} Keep your plants alive
          </span>
        </div>
      </div>
    </footer>
  );
}
