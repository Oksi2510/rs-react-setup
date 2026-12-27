import { Link } from '@tanstack/react-router';
import styles from './Header.module.css';
import { useTheme } from '../../context/ThemeContext';

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={styles.header}>
      <nav className={styles.navigation}>
        <Link to="/catalog" className={styles.link}>
          Catalog
        </Link>
        <Link to="/cart" className={styles.link}>
          Cart
        </Link>
      </nav>
      <button onClick={toggleTheme} className={styles.button}>
        {theme}
      </button>
    </header>
  );
};

export default Header;
