import { render, screen } from '@testing-library/react';
import CatalogPage from './CatalogPage';

describe('CatalogPage', () => {
  it('renders the catalog in app', () => {
    render(<CatalogPage characters={[]} />);
    expect(screen.getByRole('list')).toBeInTheDocument();
  });
});
