import { render, screen } from '@testing-library/react';
import AboutPage from './AboutPage';
import oksiAvatar from '../../assets/oksi2510/oksiAvatar.png';

describe('AboutPage', () => {
  it('renders the About page headings', () => {
    render(<AboutPage />);
    expect(screen.getByRole('heading', { name: 'Oksana' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'About the App' })).toBeInTheDocument();
  });

  it('renders about page', () => {
    render(<AboutPage />);
    expect(screen.getByText(/This is her second course at RS School/iu)).toBeInTheDocument();
  });

  it('renders about page img alt', () => {
    render(<AboutPage />);
    const avatar = screen.getByRole('img', { name: "Oksana's avatar" });
    expect(avatar).toHaveAttribute('src', oksiAvatar);
    expect(avatar).toBeInTheDocument();
  });

  it('renders about page and shows the React course link', () => {
    render(<AboutPage />);
    expect(screen.getByRole('link', { name: 'learning React' })).toBeInTheDocument();
  });

  it('renders links to the official RS School React course', () => {
    render(<AboutPage />);
    expect(screen.getByRole('link', { name: 'learning React' })).toHaveAttribute(
      'href',
      'https://rs.school/courses/reactjs',
    );
  });
});
