import styles from './ProductCard.module.css';
import type { Product } from '../../../types/Product';
import { useState } from 'react';
import getAvailableQuantity from '../../utils/getAvailableQuantity';

function ProductCard({ product }: { product: Product }) {
  const [count, setCount] = useState(0);
  const availebl = getAvailableQuantity(product.quantity, 0); //ToDo вместо 0 берем количество в карзине
  let cost = count * product.price;
  return (
    <li className={styles.card}>
      <h3 className={styles.name}>{product.name}</h3>
      <div className={styles.img_box}>
        <img className={styles.img} src={product.image} alt="product" />
      </div>
      <p>{product.description}</p>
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
        <button className={styles.add_to_cart_button}>Add to cart</button>
      </div>
    </li>
  );
}

export default ProductCard;
