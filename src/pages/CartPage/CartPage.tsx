import styles from './CartPage.module.css';
import type { Product } from '../../../types/Product';
import ProductCardForCart from '../../components/ProductCardForCart/ProductCardForCart';

function CartPage({ products }: { products: Product[] }) {
  let total = 0;
  return (
    <div className={styles.wrapper}>
      <h2>Your shopping cart:</h2>
      <div className={styles.list_wrapper}>
        <ul className={styles.list}>
          {products.map((product) => {
            return <ProductCardForCart key={product.id} product={product} />;
          })}
        </ul>
      </div>
      <div className={styles.total}>Total price: {total}$</div>
    </div>
  );
}

export default CartPage;
