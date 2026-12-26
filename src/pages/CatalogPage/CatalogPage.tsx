import styles from './CatalogPage.module.css';
import ProductCard from '../../components/ProductCard/ProductCard';
import type { Product } from '../../../types/Product';

function CatalogPage({ products }: { products: Product[] }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.list_wrapper}>
        <ul className={styles.list}>
          {products.map((product) => {
            return <ProductCard key={product.id} product={product} />;
          })}
        </ul>
      </div>
    </div>
  );
}

export default CatalogPage;
