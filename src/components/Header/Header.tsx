import { Link } from '@tanstack/react-router';

const Header = () => {
  return (
    <header>
      <nav>
        <Link to="/catalog">Catalog</Link>
      </nav>
    </header>
  );
};

export default Header;
