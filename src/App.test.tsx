import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders the header in app', async () => {
    render(<App />);

    const header = await screen.findByRole('banner');
    expect(header).toBeInTheDocument();
  });
});
