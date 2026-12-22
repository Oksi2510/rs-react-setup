import { render, screen } from '@testing-library/react';
import CharacterDetails from './CharacterDetails';
import type { Character } from '../../types/Character';

describe('CharacterDetails', () => {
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

  it('shows the character details', () => {
    render(<CharacterDetails dataCharacter={characterTest} onClose={() => {}} />);
    expect(screen.getByRole('heading', { name: 'Test' })).toBeInTheDocument();
    expect(screen.getByText(/Status:/iu)).toBeInTheDocument();
    expect(screen.getByText(/Species:/iu)).toBeInTheDocument();
    expect(screen.getByText(/Gender:/iu)).toBeInTheDocument();
    expect(screen.getByText(/Origin:/iu)).toBeInTheDocument();
    expect(screen.getByText(/Episodes appeared in:/iu)).toBeInTheDocument();
  });
  it('shows the character details from data', () => {
    render(<CharacterDetails dataCharacter={characterTest} onClose={() => {}} />);
    expect(screen.getByText(/Status: Alive/iu)).toBeInTheDocument();
    expect(screen.getByText(/Species: Test/iu)).toBeInTheDocument();
    expect(screen.getByText(/Gender: unknown/iu)).toBeInTheDocument();
  });
  it('renders nothing when there is no character', () => {
    const { container } = render(<CharacterDetails dataCharacter={null} onClose={() => {}} />);
    expect(container.firstChild).toBeNull();
  });
});
