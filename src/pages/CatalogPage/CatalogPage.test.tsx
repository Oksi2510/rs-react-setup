import { render } from '@testing-library/react';
import { vi } from 'vitest';
import CatalogPage from './CatalogPage';
import styles from './CatalogPage.module.css';

vi.mock('@tanstack/react-router', () => ({
  Outlet: () => null,
}));

describe('CatalogPage', () => {
  it('renders the catalog wrapper', () => {
    const { container } = render(<CatalogPage characters={[]} />);
    expect(container.firstElementChild).toHaveClass(styles.wrapper);
  });
});
