import styles from './Navbar.module.css';
import { Link, NavLink } from 'react-router-dom';
import { useAppState } from '../../context/AppStateProvider';
import { useAuth } from '../../context/AuthProvider';
import HomeIcon from '../../assets/icons/HomeIcon';
import HeartIcon from '../../assets/icons/HeartIcon';
import UserIcon from '../../assets/icons/UserIcon';

export default function Navbar() {
  const { state } = useAppState();
  const { user } = useAuth();

  return (
    <nav className={styles.navbar} aria-label="Main navigation">
      <Link className={styles.logoLink} to="/">
        <span className={styles.logoIcon}>🐕</span>
        <span className={styles.logoText}>Dogo</span>
      </Link>
      <div className={styles.navRight}>
        <div className={styles.navigationButtonsContainer}>
          <NavLink
            className={({ isActive }) =>
              isActive ? `${styles.navigationButton} ${styles.active}` : styles.navigationButton
            }
            to="/"
            end
          >
            <span className={styles.navigationText}>Breeds</span>
            <HomeIcon className={styles.navigationIcon} aria-hidden="true" />
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? `${styles.navigationButton} ${styles.active}` : styles.navigationButton
            }
            to="/favourites"
          >
            <span className={styles.navigationText}>Favourites</span>
            <HeartIcon filled className={styles.navigationIcon} aria-hidden="true" />
            {state.favourites.length > 0 && (
              <span className={styles.favouriteCounter}>{state.favourites.length}</span>
            )}
          </NavLink>
        </div>
        {user && (
          <NavLink
            className={({ isActive }) =>
              isActive ? `${styles.userLink} ${styles.active}` : styles.userLink
            }
            to="/my-account"
          >
            <span className={styles.userName}>{user.firstName}</span>
            <UserIcon className={styles.navigationIcon} aria-hidden="true" />
          </NavLink>
        )}
      </div>
    </nav>
  );
}
