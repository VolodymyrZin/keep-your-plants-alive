'use client';
import { logout } from '@/lib/api/auth';
import css from './UserCard.module.css';
import Image from 'next/image';
import { useAuthStore } from '@/store/authStore';
import { getUserStats, updateProfile } from '@/lib/api/users';
import type { UserFormValues, UserStats } from '@/types/user';
import * as Yup from 'yup';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import Loader from '../../common/Loader/Loader';

export default function UserCard() {
  const clearUser = useAuthStore(state => state.clearUser);
  const setUser = useAuthStore(state => state.setUser);
  const user = useAuthStore(state => state.user);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [userStats, setUserStats] = useState<UserStats>({
    plantCount: 0,
    wateringStreak: 0,
  });
  const [loadingStats, setLoadingStats] = useState(true);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const max_avatar_size = 5 * 1024 * 1024;
  const allowed_avatar_types = ['image/jpeg', 'image/png', 'image/webp'];
  const initialValues = {
    name: user?.name ?? '',
    phone: user?.phone ?? '',
    photo: null,
  };
  const updateUserSchema = Yup.object().shape({
    name: Yup.string()
      .min(2, 'Name should be at least 2 characters')
      .max(50, 'Name should be maximum 50 characters'),
    phone: Yup.string()
      .trim()
      .matches(/^\+[1-9]\d{6,14}$/, {
        message: 'International format, starts with +',
        excludeEmptyString: true,
      }),
    photo: Yup.mixed()
      .nullable()
      .test('fileType', 'Only JPEG, PNG, or WebP images are allowed', value => {
        if (!value) return true;
        return (
          value instanceof File && allowed_avatar_types.includes(value.type)
        );
      })
      .test('fileSize', 'File size must be 5 MB or less', value => {
        if (!value) return true;
        return value instanceof File && value.size <= max_avatar_size;
      }),
  });
  const handleLogout = async () => {
    try {
      await logout();
      clearUser();
      window.location.replace('/');
    } catch (error) {
      console.error(error);
      toast.error("Couldn't logout action. Try again");
    }
  };
  const handleSubmit = async (values: UserFormValues) => {
    try {
      const user = await updateProfile({
        name: values.name,
        phone: values.phone,
        ...(values.photo !== null ? { photo: values.photo } : {}),
      });
      setUser(user);
      toast.success('Profile updated');
    } catch (error) {
      console.error(error);
      toast.error("Couldn't save changes. Try again");
    }
  };
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);
  useEffect(() => {
    const fetchUserStats = async () => {
      try {
        const stats = await getUserStats();
        setUserStats(stats);
      } catch (error) {
        console.error(error);
        toast.error("Couldn't load statistics. Try again");
      } finally {
        setLoadingStats(false);
      }
    };
    fetchUserStats();
  }, []);
  return (
    <section className={css.userCardSection}>
      <div className="container">
        <Formik
          initialValues={initialValues}
          validationSchema={updateUserSchema}
          enableReinitialize
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, setFieldValue }) => (
            <Form className={css.userCardForm}>
              <div className={css.userCardInfo}>
                <div className={css.avatarBlock}>
                  <div className={css.imageContent}>
                    <div className={css.imageWrapper}>
                      <Image
                        src={
                          previewUrl
                            ? previewUrl
                            : user?.avatarUrl
                              ? user?.avatarUrl
                              : '/images/man_in_circle.avif'
                        }
                        width={96}
                        height={96}
                        unoptimized
                        alt="user photo"
                        className={css.image}
                      />
                    </div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      name="photo"
                      accept="image/jpeg, image/png, image/webp"
                      onChange={event => {
                        const file = event.currentTarget.files?.[0] ?? null;
                        if (file) {
                          const url = URL.createObjectURL(file);
                          setFieldValue('photo', file);
                          setPreviewUrl(url);
                        }
                      }}
                      className="visuallyHidden"
                    />
                    <ErrorMessage name="photo">
                      {msg => (
                        <div className={css.errorWrapper}>
                          <span className={css.error}>{msg}</span>
                        </div>
                      )}
                    </ErrorMessage>
                    <button
                      type="button"
                      aria-label="Change avatar"
                      onClick={() => fileInputRef.current?.click()}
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
                    <Field
                      type="text"
                      name="name"
                      id="name"
                      placeholder="Your name"
                      className={css.userCardInput}
                    />
                    <ErrorMessage name="name">
                      {msg => (
                        <div className={css.errorWrapper}>
                          <span className={css.error}>{msg}</span>
                        </div>
                      )}
                    </ErrorMessage>
                  </div>
                  <div className={css.userCardField}>
                    <label htmlFor="email" className={css.userCardLabel}>
                      Email
                    </label>
                    <input
                      type="text"
                      name="email"
                      value={user?.email ?? ''}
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
                    <Field
                      type="tel"
                      name="phone"
                      id="phone"
                      placeholder="+380..."
                      className={css.userCardInput}
                    />
                    <ErrorMessage name="phone">
                      {msg => (
                        <div className={css.errorWrapper}>
                          <span className={css.error}>{msg}</span>
                        </div>
                      )}
                    </ErrorMessage>
                    <span className={css.userCardText}>
                      International format, starts with +
                    </span>
                  </div>
                </div>
              </div>
              <ul className={css.statList}>
                <li className={css.statItem}>
                  <div className={css.statNumber}>
                    {loadingStats ? <Loader /> : userStats.plantCount}
                  </div>
                  <div className={css.statText}>Plants in garden</div>
                </li>
                <li className={css.statItem}>
                  <div className={css.statNumber}>
                    {loadingStats ? <Loader /> : userStats.wateringStreak}
                  </div>
                  <div className={css.statText}>Day watering streak</div>
                </li>
              </ul>
              <button
                type="submit"
                disabled={isSubmitting}
                className={css.saveChangesBtn}
              >
                {isSubmitting ? 'saving changes' : 'save changes'}
              </button>
            </Form>
          )}
        </Formik>
        <button type="button" onClick={handleLogout} className={css.logoutBtn}>
          <svg width={20} height={20} className={css.logoutIcon}>
            <use href="/sprite.svg#icon-logout" />
          </svg>
          Log out
        </button>
      </div>
    </section>
  );
}
