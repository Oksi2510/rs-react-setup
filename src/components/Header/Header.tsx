import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.navigation}>
        <a className={styles.link} href="/catalog">
          Catalog
        </a>
        <a className={styles.link} href="/about">
          About
        </a>
      </nav>
    </header>
  );
}

export default Header;
