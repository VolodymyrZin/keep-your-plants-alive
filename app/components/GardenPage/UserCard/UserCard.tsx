import css from './UserCard.module.css';
import Image from 'next/image';
import Link from 'next/link';
export default function UserCard() {
  return (
    <section className={css.userCardSection}>
      <div className="container">
        <form className={css.userCardForm}>
          <div className={css.userCardInfo}>
            <div className={css.avatarBlock}>
              <div className={css.imageContent}>
                <div className={css.imageWrapper}>
                  <Image
                    src="/images/man_in_circle.avif"
                    width={96}
                    height={96}
                    alt="user photo"
                    className={css.image}
                  />
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="visuallyHidden"
                />
                <button
                  type="button"
                  aria-label="Change avatar"
                  className={css.iconWrapper}
                >
                  <svg
                    width={11}
                    height={11}
                    aria-hidden="true"
                    className={css.iconPensil}
                  >
                    <use href="sprite.svg#icon-pensil" />
                  </svg>
                </button>
              </div>
            </div>
            <div className={css.userCardFieldsBlock}>
              <div className={css.userCardField}>
                <label htmlFor="name" className={css.userCardLabel}>
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Your name"
                  className={css.userCardInput}
                />
              </div>
              <div className={css.userCardField}>
                <label htmlFor="email" className={css.userCardLabel}>
                  Email
                </label>
                <input
                  type="text"
                  name="email"
                  id="email"
                  readOnly
                  placeholder="jane@nature.com"
                  className={css.userCardInput}
                />
                <span className={css.userCardText}>
                  Email can&apos;t be changed
                </span>
              </div>
              <div className={css.userCardField}>
                <label htmlFor="phone" className={css.userCardLabel}>
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  placeholder="+380..."
                  className={css.userCardInput}
                />
                <span className={css.userCardText}>
                  International format, starts with +
                </span>
              </div>
            </div>
          </div>
          <ul className={css.statList}>
            <li className={css.statItem}>
              <div className={css.statNumber}>12</div>
              <div className={css.statText}>Plants in garden</div>
            </li>
            <li className={css.statItem}>
              <div className={css.statNumber}>47</div>
              <div className={css.statText}>Day watering streak</div>
            </li>
          </ul>
          <button type="submit" className={css.saveChangesBtn}>
            save changes
          </button>
        </form>
        <button type="button" className={css.logoutBtn}>
          <svg width={20} height={20} className={css.logoutIcon}>
            <use href="/sprite.svg#icon-logout" />
          </svg>
          Log out
        </button>
      </div>
    </section>
  );
}
