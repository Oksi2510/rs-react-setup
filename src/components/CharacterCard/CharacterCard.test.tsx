import { render, screen } from '@testing-library/react';
import CharacterCard from './CharacterCard';
import type { Character } from '../../types/Character';

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children }: { children: import('react').ReactNode }) => <>{children}</>,
}));

describe('CharacterCard', () => {
  const characterTest: Character = {
    id: 999,
    name: 'Test',
    status: 'Alive',
    species: 'Test',
    type: 'Test',
    gender: 'unknown',
    origin: {
      name: 'Test',
      url: 'Test',
    },
    location: {
      name: 'Test',
      url: 'Test',
    },
    image: 'Test',
    episode: ['999'],
    url: 'Test',
    created: 'Test',
  };

  it('shows the character name', () => {
    render(
      <ul>
        <CharacterCard character={characterTest} />
      </ul>,
    );
    expect(screen.getByRole('heading', { name: 'Test', level: 3 })).toBeInTheDocument();
  });

  it('uses the expected character image', () => {
    render(
      <ul>
        <CharacterCard character={characterTest} />
      </ul>,
    );
    expect(screen.getByRole('img', { name: 'character' })).toHaveAttribute(
      'src',
      characterTest.image,
    );
  });
});
