import { Outlet, createRootRoute } from '@tanstack/react-router';
import Header from '../components/Header/Header';
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage';

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFoundPage,
});

function RootComponent() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
}
