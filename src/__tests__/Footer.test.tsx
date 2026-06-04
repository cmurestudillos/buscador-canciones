import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Footer from '../components/Footer';

describe('Footer', () => {
  it('renderiza el copyright con el nombre del autor', () => {
    render(<Footer />);
    expect(screen.getByText(/Carlos Mur/)).toBeInTheDocument();
  });

  it('usa el elemento footer semántico', () => {
    render(<Footer />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});
