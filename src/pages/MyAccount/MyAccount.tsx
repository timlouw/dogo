import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthProvider';
import styles from './MyAccount.module.css';

export default function MyAccount() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  if (!user) return null;

  return (
    <div className={styles.accountPage}>
      <div className={styles.accountCard}>
        <img className={styles.avatar} src={user.image} alt={`${user.firstName} ${user.lastName}`} />
        <h1 className={styles.name}>{user.firstName} {user.lastName}</h1>

        <div className={styles.infoList}>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Username</span>
            <span className={styles.infoValue}>{user.username}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Email</span>
            <span className={styles.infoValue}>{user.email}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Gender</span>
            <span className={styles.infoValue}>{user.gender}</span>
          </div>
        </div>

        <button className={styles.logoutButton} onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </div>
  );
}
