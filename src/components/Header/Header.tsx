import { Link } from '@tanstack/react-router';
import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.navigation}>
        <Link to="/catalog" className={styles.link}>
          Catalog
        </Link>
        <Link to="/about" className={styles.link}>
          About
        </Link>
      </nav>
    </header>
  );
}

export default Header;
