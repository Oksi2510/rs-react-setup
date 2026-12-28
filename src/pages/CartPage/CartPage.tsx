import styles from './CartPage.module.css';
import type { Product } from '../../../types/Product';
import ProductCardForCart from '../../components/ProductCardForCart/ProductCardForCart';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { memo } from 'react';

const MemoizedProductCardForCart = memo(ProductCardForCart);

function CartPage({ products }: { products: Product[] }) {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  return (
    <div className={styles.wrapper}>
      <h2>Your shopping cart:</h2>
      <div className={styles.list_wrapper}>
        <ul className={styles.list}>
          {cartItems.map((cartItem) => {
            const product = products.find((p) => {
              return p.id === cartItem.productId;
            });
            if (!product) return null;
            return <MemoizedProductCardForCart key={cartItem.productId} product={product} />;
          })}
        </ul>
      </div>
    </div>
  );
}

export default CartPage;
