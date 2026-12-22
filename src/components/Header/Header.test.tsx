import { render, screen } from '@testing-library/react';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import Header from './Header';

describe('Header', () => {
  beforeEach(() => {
    const rootRoute = createRootRoute({ component: Header });
    const aboutRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: '/about',
    });
    const catalogRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: '/catalog',
    });

    const router = createRouter({
      routeTree: rootRoute.addChildren([aboutRoute, catalogRoute]),
      history: createMemoryHistory({ initialEntries: ['/'] }),
    });

    render(<RouterProvider router={router} />);
  });

  it('renders the header', async () => {
    expect(await screen.findByRole('banner')).toBeInTheDocument();
  });

  it('links to About', async () => {
    const link = await screen.findByRole('link', { name: 'About' });
    expect(link).toHaveAttribute('href', '/about');
  });

  it('links to Catalog', async () => {
    const link = await screen.findByRole('link', { name: 'Catalog' });
    expect(link).toHaveAttribute('href', '/catalog');
  });
});
