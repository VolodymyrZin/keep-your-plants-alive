'use client';
import { IconEye, IconEyeClosed, IconInfoCircle } from '@tabler/icons-react';
import css from './LoginForm.module.css';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import type { LoginRequest } from '@/types/auth';
import {  login } from '@/lib/api/auth';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { getCurrentUser } from '@/lib/api/users';
export default function LoginForm() {
  const setUser = useAuthStore(state => state.setUser);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const initialValues = {
    email: '',
    password: '',
  };
  const loginSchema = Yup.object().shape({
    email: Yup.string()
      .email('Please enter a valid email')
      .required('This is a mandatory field'),
    password: Yup.string()
      .min(8, 'Password must be at least 8 characters')
      .required('This is a mandatory field'),
  });
  const handleSubmit = async (values: LoginRequest) => {
    try {
      await login(values);
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      router.replace('/garden');
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        toast.error('Invalid email or password');
      } else {
        toast.error('Something went wrong. Please try again.');
      }
    }
  };
  const togglePasswordVisible = () => setShowPassword(prev => !prev);
  return (
    <section className={css.loginFormSection}>
      <div className="container">
        <Formik
          initialValues={initialValues}
          validationSchema={loginSchema}
          onSubmit={handleSubmit}
        >
          {({ touched, errors, isSubmitting }) => (
            <Form className={css.loginForm}>
              <ul className={css.loginList}>
                <li className={css.loginItem}>
                  <label htmlFor="email" className={css.loginItemLabel}>
                    Email
                  </label>
                  <Field
                    type="email"
                    name="email"
                    id="email"
                    placeholder="you@example.com"
                    className={css.loginItemInput}
                  />

                  <ErrorMessage name="email">
                    {msg => (
                      <div className={css.errorWrapper}>
                        <IconInfoCircle stroke={2} size={16} color="#ba1a1a" />
                        <span className={css.error}>{msg}</span>
                      </div>
                    )}
                  </ErrorMessage>
                </li>
                <li className={css.loginItem}>
                  <label htmlFor="password" className={css.loginItemLabel}>
                    Password
                  </label>
                  <Field
                    type={!showPassword ? 'password' : 'text'}
                    name="password"
                    id="password"
                    placeholder="Your password"
                    className={css.loginItemInput}
                  />
                  <ErrorMessage name="password">
                    {msg => (
                      <div className={css.errorWrapper}>
                        <IconInfoCircle stroke={2} size={16} color="#ba1a1a" />
                        <span className={css.error}>{msg}</span>
                      </div>
                    )}
                  </ErrorMessage>
                  <button
                    type="button"
                    aria-label={
                      !showPassword ? 'Show password' : 'Hide password'
                    }
                    onClick={togglePasswordVisible}
                    className={css.iconBtn}
                  >
                    {showPassword ? (
                      <IconEyeClosed
                        stroke={2}
                        color="#727974"
                        className={css.inputIcon}
                      />
                    ) : (
                      <IconEye
                        stroke={2}
                        color="#727974"
                        className={css.inputIcon}
                      />
                    )}
                  </button>
                </li>

                <li className={css.loginItem}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={css.loginBtn}
                  >
                    {isSubmitting ? 'logging in...' : 'log in'}
                  </button>
                </li>
              </ul>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  );
}
