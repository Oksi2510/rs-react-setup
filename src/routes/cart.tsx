import { createFileRoute } from '@tanstack/react-router';
import CartPage from '../pages/CartPage/CartPage';
import { getProducts } from '../services/getProducts';

export const Route = createFileRoute('/cart')({
  component: RouteComponent,
  loader: () => getProducts(),
});

function RouteComponent() {
  const products = Route.useLoaderData();
  return <CartPage products={products} />;
}
