'use client';
import { IconInfoCircle } from '@tabler/icons-react';
import css from './Error.module.css';
export interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}
export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className={css.wrapper}>
      <IconInfoCircle stroke={2} />
      <h3 className={css.errorTitle}>Something went wrong!</h3>
      <span className={css.errorText}>
        An unexpected error occurred. Please try again.
      </span>
      <button type="button" onClick={reset} className={css.tryAgainBtn}>
        Try again
      </button>
    </div>
  );
}
