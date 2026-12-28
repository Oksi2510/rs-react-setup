import type { Product } from '../../../types/Product';
import styles from './ProductCardForCart.module.css';
import getAvailableQuantity from '../../utils/getAvailableQuantity';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import { decreaseQuantity, addItem } from '../../store/cartSlice';

const ProductCardForCart = ({ product }: { product: Product }) => {
  const dispatch = useDispatch();
  const cartQuantity = useSelector(
    (state: RootState) =>
      state.cart.items.find((item) => item.productId === product.id)?.quantity ?? 0,
  );
  let cost = cartQuantity * product.price;
  const availebl = getAvailableQuantity(product.quantity, cartQuantity);
  return (
    <li className={styles.card}>
      <div className={styles.img_box}>
        <img className={styles.img} src={product.image} alt="product" />
      </div>
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.description}>{product.description}</p>
      <div className={styles.card_info}>
        <div>Price: {product.price}$</div>
        <div>Cost: {cost.toFixed(1)}$</div>
        <div>Availebl: {availebl}</div>
        <div className={styles.counter_container}>
          <div className={styles.counter}>
            <button
              onClick={() => dispatch(decreaseQuantity(product.id))}
              type="button"
              className={styles.counter_button}
            >
              -
            </button>
            <span className={styles.count}>{cartQuantity}</span>
            <button
              onClick={() => dispatch(addItem({ productId: product.id, quantity: 1 }))}
              disabled={availebl <= 0}
              type="button"
              className={styles.counter_button}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </li>
  );
};

export default ProductCardForCart;
