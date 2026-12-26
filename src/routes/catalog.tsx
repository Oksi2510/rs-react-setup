import { createFileRoute } from '@tanstack/react-router';
import CatalogPage from '../pages/CatalogPage/CatalogPage';
import { getProducts } from '../services/getProducts';

export const Route = createFileRoute('/catalog')({
  component: RouteComponent,
  loader: () => getProducts(),
});

function RouteComponent() {
  const products = Route.useLoaderData();
  return <CatalogPage products={products} />;
}
