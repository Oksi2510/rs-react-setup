import { useState } from 'react';
import type { Product } from '../../../types/Product';
import styles from './ProductCardForCart.module.css';
import getAvailableQuantity from '../../utils/getAvailableQuantity';

const ProductCardForCart = ({ product }: { product: Product }) => {
  const [count, setCount] = useState(0);
  let cost = count * product.price;
  const availebl = getAvailableQuantity(product.quantity, 0); //ToDo вместо 0 берем количество в карзине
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
              onClick={() => setCount((prev) => Math.max(0, prev - 1))}
              type="button"
              className={styles.counter_button}
            >
              -
            </button>
            <span className={styles.count}>{count}</span>
            <button
              onClick={() => setCount((prev) => Math.min(product.quantity, prev + 1))}
              type="button"
              className={styles.counter_button}
            >
              +
            </button>
          </div>
          <button className={styles.delate_btn}>Delete</button>
        </div>
      </div>
    </li>
  );
};

export default ProductCardForCart;
