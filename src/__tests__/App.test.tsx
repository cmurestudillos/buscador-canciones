import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import type { AxiosResponse } from 'axios';
import App from '../App';

vi.mock('axios');

const mockAxiosGet = vi.mocked(axios.get);

function res<T>(data: T): Promise<AxiosResponse<T>> {
  return Promise.resolve({ data } as AxiosResponse<T>);
}

describe('App', () => {
  beforeEach(() => {
    mockAxiosGet.mockReset();
  });

  it('renderiza el header con el título', () => {
    render(<App />);
    expect(screen.getByText('Buscador de Canciones')).toBeInTheDocument();
  });

  it('no muestra resultados en el estado inicial', () => {
    render(<App />);
    expect(screen.queryByText(/Letra de la Canci/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Información del Artista/)).not.toBeInTheDocument();
  });

  it('muestra los resultados tras una búsqueda exitosa', async () => {
    mockAxiosGet
      .mockImplementationOnce(() => res({ lyrics: 'Look at the stars' }))
      .mockImplementationOnce(() => res({ artists: [{ strGenre: 'Alternative Rock' }] }));

    render(<App />);
    await userEvent.type(screen.getByPlaceholderText('Ej: Coldplay'), 'Coldplay');
    await userEvent.type(screen.getByPlaceholderText('Ej: Yellow'), 'Yellow');
    await userEvent.click(screen.getByRole('button', { name: 'Buscar' }));

    await waitFor(() =>
      expect(screen.getByText('Look at the stars')).toBeInTheDocument()
    );
    expect(screen.getByText('Alternative Rock')).toBeInTheDocument();
  });

  it('muestra el error cuando la API falla', async () => {
    mockAxiosGet.mockRejectedValue(new Error('Network Error'));

    render(<App />);
    await userEvent.type(screen.getByPlaceholderText('Ej: Coldplay'), 'Coldplay');
    await userEvent.type(screen.getByPlaceholderText('Ej: Yellow'), 'Yellow');
    await userEvent.click(screen.getByRole('button', { name: 'Buscar' }));

    await waitFor(() =>
      expect(
        screen.getByText(/No se encontraron resultados/)
      ).toBeInTheDocument()
    );
  });

  it('limpia el error al escribir en el formulario', async () => {
    mockAxiosGet.mockRejectedValue(new Error('Network Error'));

    render(<App />);
    await userEvent.type(screen.getByPlaceholderText('Ej: Coldplay'), 'Coldplay');
    await userEvent.type(screen.getByPlaceholderText('Ej: Yellow'), 'Yellow');
    await userEvent.click(screen.getByRole('button', { name: 'Buscar' }));

    await waitFor(() =>
      expect(screen.getByText(/No se encontraron resultados/)).toBeInTheDocument()
    );

    await userEvent.type(screen.getByPlaceholderText('Ej: Coldplay'), 'x');
    expect(screen.queryByText(/No se encontraron resultados/)).not.toBeInTheDocument();
  });

  it('llama a las dos APIs con los parámetros correctos', async () => {
    mockAxiosGet
      .mockImplementationOnce(() => res({ lyrics: '' }))
      .mockImplementationOnce(() => res({ artists: null }));

    render(<App />);
    await userEvent.type(screen.getByPlaceholderText('Ej: Coldplay'), 'Coldplay');
    await userEvent.type(screen.getByPlaceholderText('Ej: Yellow'), 'Yellow');
    await userEvent.click(screen.getByRole('button', { name: 'Buscar' }));

    await waitFor(() => expect(mockAxiosGet).toHaveBeenCalledTimes(2));
    expect(mockAxiosGet).toHaveBeenCalledWith(
      'https://api.lyrics.ovh/v1/Coldplay/Yellow'
    );
    expect(mockAxiosGet).toHaveBeenCalledWith(
      'https://www.theaudiodb.com/api/v1/json/2/search.php?s=Coldplay'
    );
  });
});
