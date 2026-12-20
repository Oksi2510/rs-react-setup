import { render, screen } from '@testing-library/react';
import CharacterCard from './CharacterCard';
import example from '../../assets/oksi2510/oksiRun.png';

describe('CharacterCard', () => {
  it('shows the character name', () => {
    render(
      <ul>
        <CharacterCard />
      </ul>,
    );
    expect(screen.getByRole('heading', { name: 'Name', level: 3 })).toBeInTheDocument();
  });

  it('uses the expected character image', () => {
    render(
      <ul>
        <CharacterCard />
      </ul>,
    );
    expect(screen.getByRole('img', { name: 'character' })).toHaveAttribute('src', example);
  });
});
