'use client';
import { IconEye, IconEyeClosed } from '@tabler/icons-react';
import css from './RegisterForm.module.css';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import type { RegisterFormValues, RegisterResponse } from '@/types/auth';
import { useAuthStore } from '@/store/authStore';
import {
  getCurrentUser,
  login,
  refreshSession,
  register,
} from '@/lib/api/auth';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
export default function RegisterForm() {
  const router = useRouter();
  const setUser = useAuthStore(state => state.setUser);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const initialValues = {
    email: '',
    password: '',
    confirmPassword: '',
  };
  const registrationSchema = Yup.object().shape({
    email: Yup.string()
      .email('Please enter a valid email')
      .required('This is a mandatory field'),
    password: Yup.string()
      .min(8, 'Password must be at least 8 characters')
      .required('This is a mandatory field'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password')], "Passwords don't match")
      .required('This is a mandatory field'),
  });
  const handleSubmit = async (values: RegisterFormValues) => {
    try {
      await register({ email: values.email, password: values.password });
      await login({ email: values.email, password: values.password });
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      router.replace('/garden');
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        toast.error('User with this email already exists');
      }
    }
  };
  const togglePasswordVisibility = () =>
    setShowPassword(showPassword => !showPassword);
  const toggleConfirmPasswordVisibility = () =>
    setShowConfirmPassword(showConfirmPassword => !showConfirmPassword);
  return (
    <section className={css.registerFormSection}>
      <div className="container">
        <Formik
          initialValues={initialValues}
          validationSchema={registrationSchema}
          onSubmit={handleSubmit}
        >
          {({ touched, errors, isSubmitting }) => (
            <Form className={css.registerForm}>
              <ul className={css.registerList}>
                <li className={css.registerItem}>
                  <label htmlFor="email" className={css.registerItemLabel}>
                    Email
                  </label>
                  <Field
                    type="email"
                    name="email"
                    id="email"
                    placeholder="you@example.com"
                    className={css.registerItemInput}
                  />
                  <ErrorMessage name="email">
                    {msg => (
                      <div className={css.errorWrapper}>
                        <span className={css.error}>{msg}</span>
                      </div>
                    )}
                  </ErrorMessage>
                </li>
                <li className={css.registerItem}>
                  <label htmlFor="password" className={css.registerItemLabel}>
                    Password
                  </label>
                  <Field
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    id="password"
                    placeholder="Your password"
                    className={css.registerItemInput}
                  />
                  <button
                    type="button"
                    aria-label={
                      showPassword ? 'Show password' : 'Hide password'
                    }
                    onClick={togglePasswordVisibility}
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
                  <ErrorMessage name="password">
                    {msg => (
                      <div className={css.errorWrapper}>
                        <span className={css.error}>{msg}</span>
                      </div>
                    )}
                  </ErrorMessage>
                </li>
                <li className={css.registerItem}>
                  <label
                    htmlFor="confirm-password"
                    className={css.registerItemLabel}
                  >
                    Confirm password
                  </label>
                  <Field
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    id="confirm-password"
                    placeholder="Repeat the password"
                    className={css.registerItemInput}
                  />
                  <button
                    type="button"
                    aria-label={
                      showPassword ? 'Show password' : 'Hide password'
                    }
                    onClick={toggleConfirmPasswordVisibility}
                    className={css.iconBtn}
                  >
                    {showConfirmPassword ? (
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
                  <ErrorMessage name="confirmPassword">
                    {msg => (
                      <div className={css.errorWrapper}>
                        <span className={css.error}>{msg}</span>
                      </div>
                    )}
                  </ErrorMessage>
                </li>
                <li className={css.registerItem}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={css.submitBtn}
                  >
                    {!isSubmitting ? 'Create account' : 'Creating...'}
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
