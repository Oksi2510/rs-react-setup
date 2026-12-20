import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders the header in app', () => {
    render(<App />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });
});
