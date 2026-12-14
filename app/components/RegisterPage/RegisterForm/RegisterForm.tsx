import { IconEye, IconEyeClosed } from '@tabler/icons-react';
import css from './RegisterForm.module.css';
export default function RegisterForm() {
  return (
    <section className={css.registerFormSection}>
      <div className="container">
        <form className={css.registerForm}>
          <ul className={css.registerList}>
            <li className={css.registerItem}>
              <label htmlFor="email" className={css.registerItemLabel}>
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                required
                placeholder="you@example.com"
                className={css.registerItemInput}
              />
            </li>
            <li className={css.registerItem}>
              <label htmlFor="password" className={css.registerItemLabel}>
                Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                required
                placeholder="Your password"
                className={css.registerItemInput}
              />
              {/* <IconEyeClosed
                stroke={2}
                color="#727974"
                className={css.inputIcon}
              /> */}
              <IconEye stroke={2} color="#727974" className={css.inputIcon} />
            </li>
            <li className={css.registerItem}>
              <label
                htmlFor="confirm-password"
                className={css.registerItemLabel}
              >
                Confirm password
              </label>
              <input
                type="password"
                name="confirmPassword"
                id="confirm-password"
                required
                placeholder="Repeat the password"
                className={css.registerItemInput}
              />
              {/* <IconEyeClosed
                stroke={2}
                color="#727974"
                className={css.inputIcon}
              /> */}
              <IconEye stroke={2} color="#727974" className={css.inputIcon} />
            </li>
            <li className={css.registerItem}>
              <button type="submit" className={css.submitBtn}>
                Create account
              </button>
            </li>
          </ul>
        </form>
      </div>
    </section>
  );
}
