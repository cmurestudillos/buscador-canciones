import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Spinner from '../components/Spinner';

describe('Spinner', () => {
  it('renderiza el texto de carga', () => {
    render(<Spinner />);
    expect(screen.getByText('Buscando...')).toBeInTheDocument();
  });

  it('renderiza el anillo del spinner', () => {
    const { container } = render(<Spinner />);
    expect(container.querySelector('.spinner-ring')).toBeInTheDocument();
  });
});
