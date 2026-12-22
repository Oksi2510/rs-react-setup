import { createFileRoute, redirect } from '@tanstack/react-router';
import { getCharacterDetails } from '../services/getCharacterDetails';
import CharacterDetails from '../components/CharacterDetails/CharacterDetails';

export const Route = createFileRoute('/catalog/$characterId')({
  component: RouteComponent,
  loader: ({ params }) => {
    const id = Number(params.characterId);

    if (!Number.isInteger(id) || id <= 0) {
      throw redirect({ to: '/catalog', search: true, replace: true });
    }

    return getCharacterDetails(id);
  },
});

function RouteComponent() {
  const characterItem = Route.useLoaderData();
  const navigate = Route.useNavigate();
  return (
    <CharacterDetails
      dataCharacter={characterItem}
      onClose={() => void navigate({ to: '/catalog', search: true })}
    />
  );
}
