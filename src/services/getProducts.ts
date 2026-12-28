import type { Product } from '../../types/Product';

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/products.json`);

  if (!response.ok) {
    throw new Error(`Could not load products: ${response.status}`);
  }

  const products: Product[] = await response.json();
  return products.map((product) => ({
    ...product,
    image: product.image.replace(/^\/products\//u, `${import.meta.env.BASE_URL}products/`),
  }));
}
