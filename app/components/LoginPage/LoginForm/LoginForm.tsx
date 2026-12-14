import { IconEye, IconEyeClosed } from '@tabler/icons-react';
import css from './LoginForm.module.css';
export default function LoginForm() {
  return (
    <section className={css.loginFormSection}>
      <div className="container">
        <form className={css.loginForm}>
          <ul className={css.loginList}>
            <li className={css.loginItem}>
              <label htmlFor="email" className={css.loginItemLabel}>
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                required
                placeholder="you@example.com"
                className={css.loginItemInput}
              />
            </li>
            <li className={css.loginItem}>
              <label htmlFor="password" className={css.loginItemLabel}>
                Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                required
                placeholder="Your password"
                className={css.loginItemInput}
              />
              {/* <IconEyeClosed
                stroke={2}
                color="#727974"
                className={css.inputIcon}
              /> */}
              <IconEye stroke={2} color="#727974" className={css.inputIcon} />
            </li>

            <li className={css.loginItem}>
              <button type="submit" className={css.loginBtn}>
                log in
              </button>
            </li>
          </ul>
        </form>
      </div>
    </section>
  );
}
