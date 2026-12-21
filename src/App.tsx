import { createRouter, RouterProvider } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';

const router = createRouter({ routeTree, basepath: import.meta.env.BASE_URL });

export function App() {
  return <RouterProvider router={router} />;
}
