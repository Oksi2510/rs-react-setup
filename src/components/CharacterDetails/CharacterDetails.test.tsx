import { render, screen } from '@testing-library/react';
import CharacterDetails from './CharacterDetails';
import type { Character } from '../../types/Character';

describe('CharacterDetails', () => {
  it('shows the character details', () => {
    const character: Character = { name: 'Oksana' };
    render(<CharacterDetails dataCharacter={character} onClose={() => {}} />);
    expect(screen.getByRole('heading', { name: 'Oksana' })).toBeInTheDocument();
    expect(screen.getByText(/Status:/iu)).toBeInTheDocument();
    expect(screen.getByText(/Species:/iu)).toBeInTheDocument();
    expect(screen.getByText(/Gender:/iu)).toBeInTheDocument();
    expect(screen.getByText(/Origin:/iu)).toBeInTheDocument();
    expect(screen.getByText(/Episodes appeared in:/iu)).toBeInTheDocument();
  });
});
