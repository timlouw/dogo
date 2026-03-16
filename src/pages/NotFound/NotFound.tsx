import { useNavigate, useRouteError } from 'react-router-dom';
import styles from './NotFound.module.css';
import type { RouteError } from '../../models/router.models';

interface NotFoundProps {
  propsError?: RouteError;
}

export default function NotFound({ propsError }: NotFoundProps) {
  const routeError = useRouteError() as RouteError | null;
  const navigate = useNavigate();
  const errorToRender = propsError ?? routeError;

  return (
    <div className={styles.errorPage} role="alert">
      <h1>Oops!</h1>
      <p className={styles.statusText}>{errorToRender?.statusText ?? 'Page Not Found'}</p>
      <p className={styles.message}>{errorToRender?.error?.message ?? "The page you're looking for doesn't exist."}</p>
      <button className={styles.returnHomeButton} onClick={() => navigate('/')}>
        Return Home
      </button>
    </div>
  );
}
