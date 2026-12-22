import { createFileRoute } from '@tanstack/react-router';
import CatalogPage from '../pages/CatalogPage/CatalogPage';
import { getCharacters } from '../services/character-api';

export const Route = createFileRoute('/catalog')({
  component: RouteComponent,
  validateSearch: (search) => ({ page: Number(search.page) || 1 }),
  loaderDeps: ({ search }) => ({ page: search.page }),
  loader: ({ deps }) => getCharacters(deps.page),
});

function RouteComponent() {
  const data = Route.useLoaderData();
  return <CatalogPage characters={data.results} />;
}
