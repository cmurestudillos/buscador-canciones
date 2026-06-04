import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Info from '../components/Info';
import type { ArtistInfo } from '../types';

const mockArtista: ArtistInfo = {
  strGenre: 'Alternative Rock',
  strBiographyES: 'Banda de rock británica formada en Londres.',
  strFacebook: 'www.facebook.com/coldplay',
  strTwitter: 'twitter.com/coldplay',
  strLastFMChart: 'https://www.last.fm/music/Coldplay',
};

describe('Info', () => {
  it('no renderiza nada cuando info es null', () => {
    const { container } = render(<Info info={null} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renderiza el género del artista', () => {
    render(<Info info={mockArtista} />);
    expect(screen.getByText('Alternative Rock')).toBeInTheDocument();
  });

  it('renderiza la biografía en español', () => {
    render(<Info info={mockArtista} />);
    expect(screen.getByText('Banda de rock británica formada en Londres.')).toBeInTheDocument();
  });

  it('usa la biografía en inglés como fallback si no hay español', () => {
    const artistaSinBioES: ArtistInfo = {
      strBiography: 'British rock band formed in London.',
    };
    render(<Info info={artistaSinBioES} />);
    expect(screen.getByText('British rock band formed in London.')).toBeInTheDocument();
  });

  it('renderiza los iconos de redes sociales cuando están disponibles', () => {
    const { container } = render(<Info info={mockArtista} />);
    expect(container.querySelector('.fa-facebook')).toBeInTheDocument();
    expect(container.querySelector('.fa-twitter')).toBeInTheDocument();
    expect(container.querySelector('.fa-lastfm')).toBeInTheDocument();
  });

  it('no renderiza redes sociales cuando no hay datos', () => {
    const artistaSinRedes: ArtistInfo = { strGenre: 'Pop' };
    const { container } = render(<Info info={artistaSinRedes} />);
    expect(container.querySelector('.social-icons')).not.toBeInTheDocument();
  });

  it('no renderiza la imagen si no hay thumbnail', () => {
    const { container } = render(<Info info={{ strGenre: 'Rock' }} />);
    expect(container.querySelector('img')).not.toBeInTheDocument();
  });
});
