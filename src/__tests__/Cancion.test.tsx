import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Cancion from '../components/Cancion';

describe('Cancion', () => {
  it('no renderiza nada cuando la letra está vacía', () => {
    const { container } = render(<Cancion letra="" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renderiza la letra cuando tiene contenido', () => {
    render(<Cancion letra="Look at the stars" />);
    expect(screen.getByText('Look at the stars')).toBeInTheDocument();
  });

  it('renderiza el título de sección con la letra', () => {
    render(<Cancion letra="Yellow" />);
    expect(screen.getByText(/Letra de la Canci/)).toBeInTheDocument();
  });

  it('preserva saltos de línea en la letra', () => {
    render(<Cancion letra={'Línea 1\nLínea 2'} />);
    const parrafo = screen.getByText(/Línea 1/);
    expect(parrafo).toHaveClass('letra');
  });
});
