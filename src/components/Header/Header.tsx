import { Link } from '@tanstack/react-router';
import styles from './Header.module.css';
import { useTheme } from '../../context/ThemeContext';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import type { Product } from '../../../types/Product';

const Header = ({ products }: { products: Product[] }) => {
  const { theme, toggleTheme } = useTheme();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return sum + (product?.price ?? 0) * item.quantity;
  }, 0);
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
      <div>Total quantity: {totalQuantity}</div>
      <div>Total price: ${totalPrice.toFixed(2)}</div>
      <button onClick={toggleTheme} className={styles.button}>
        {theme}
      </button>
    </header>
  );
};

export default Header;
