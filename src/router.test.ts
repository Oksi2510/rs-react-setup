import { createMemoryHistory, createRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';

const router = createRouter({ routeTree, history: createMemoryHistory() });

it('matches the catalog URL to the catalog route', () => {
  const matches = router.matchRoutes('/catalog');

  expect(matches.at(-1)?.routeId).toBe('/catalog');
});

it('matches the cart URL to the cart route', () => {
  const matches = router.matchRoutes('/cart');

  expect(matches.at(-1)?.routeId).toBe('/cart');
});
