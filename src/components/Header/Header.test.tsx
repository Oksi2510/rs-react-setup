import { render, screen } from '@testing-library/react';
import Header from './Header';

describe('Header', () => {
  it('renders the Header', () => {
    render(<Header />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it("renders the Header's link to about page", () => {
    render(<Header />);
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
  });

  it("renders the Header's link to catalog page", () => {
    render(<Header />);
    expect(screen.getByRole('link', { name: 'Catalog' })).toBeInTheDocument();
  });
});
