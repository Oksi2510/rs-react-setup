import styles from './ProductCard.module.css';
import type { Product } from '../../../types/Product';

function ProductCard({ product }: { product: Product }) {
  let cost = 0;
  return (
    <li className={styles.card}>
      <h3 className={styles.name}>{product.name}</h3>
      <div className={styles.img_box}>
        <img className={styles.img} src={product.image} alt="product" />
      </div>
      <p>{product.description}</p>
      <div>Price: {product.price}$</div>
      <div>Cost: {cost}$</div>
      <div className={styles.counter_container}>
        <div className={styles.counter}>
          <button type="button" className={styles.counter_button}>
            -
          </button>
          <span className={styles.count}>0</span>
          <button type="button" className={styles.counter_button}>
            +
          </button>
        </div>
        <button className={styles.add_to_cart_button}>Add to cart</button>
      </div>
    </li>
  );
}

export default ProductCard;
