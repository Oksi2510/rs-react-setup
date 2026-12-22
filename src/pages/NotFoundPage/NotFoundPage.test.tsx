import { render, screen } from '@testing-library/react';
import NotFoundPage from './NotFoundPage';
import errorPage from '../../assets/images/error404.png';

describe('NotFoundPage', () => {
  it('renders the not found page ', () => {
    render(<NotFoundPage />);
    expect(
      screen.getByText(/Looks like we ended up in the wrong dimension…/iu),
    ).toBeInTheDocument();
  });

  it('renders 404 img', () => {
    render(<NotFoundPage />);
    const img = screen.getByRole('img', { name: 'error 404' });
    expect(img).toHaveAttribute('src', errorPage);
    expect(img).toBeInTheDocument();
  });
});
