import { Outlet, createRootRoute } from '@tanstack/react-router';
import Header from '../components/Header/Header';
import { getProducts } from '../services/getProducts';

export const Route = createRootRoute({
  component: RootComponent,
  loader: getProducts,
});

function RootComponent() {
  const products = Route.useLoaderData();
  return (
    <>
      <Header products={products} />
      <main>
        <Outlet />
      </main>
    </>
  );
}
