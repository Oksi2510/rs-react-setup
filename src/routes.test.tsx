import { render, screen } from '@testing-library/react';
import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { expect, it } from 'vitest';
import { routeTree } from './routeTree.gen';

function openPage(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  });

  render(<RouterProvider router={router} />);
}

it('opens the About page', async () => {
  openPage('/about');
  expect(await screen.findByRole('heading', { name: 'About the App' })).toBeInTheDocument();
});

it('shows 404 for an unknown URL', async () => {
  openPage('/does-not-exist');
  expect(await screen.findByAltText('error 404')).toBeInTheDocument();
});
it('shows character details', async () => {
  vi.stubGlobal('fetch', (url: string) =>
    Promise.resolve(
      Response.json(
        url.includes('?page=')
          ? { info: { pages: 1 }, results: [] }
          : {
              id: 1,
              name: 'Rick Sanchez',
              status: 'Alive',
              species: 'Human',
              gender: 'Male',
              origin: { name: 'Earth' },
              episode: [],
              image: '/rick.png',
            },
      ),
    ),
  );

  try {
    openPage('/catalog/1');
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
  } finally {
    vi.unstubAllGlobals();
  }
});
