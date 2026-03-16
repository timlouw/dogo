import styles from './Loader.module.css';

interface LoaderProps {
  text: string;
}

export default function Loader({ text }: LoaderProps) {
  return (
    <div className={styles.loaderContainer} role="status" aria-live="polite">
      <div className={styles.spinner} aria-hidden="true"></div>
      <p>{text}</p>
    </div>
  );
}
