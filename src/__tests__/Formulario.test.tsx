import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Formulario from '../components/Formulario';

const mockProps = {
  guardarBusquedaLetra: vi.fn(),
  cargando: false,
  limpiarError: vi.fn(),
};

describe('Formulario', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renderiza los inputs y el botón', () => {
    render(<Formulario {...mockProps} />);
    expect(screen.getByPlaceholderText('Ej: Coldplay')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ej: Yellow')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Buscar' })).toBeInTheDocument();
  });

  it('muestra error de validación al enviar con campos vacíos', async () => {
    render(<Formulario {...mockProps} />);
    await userEvent.click(screen.getByRole('button', { name: 'Buscar' }));
    expect(screen.getByText('Todos los campos son obligatorios')).toBeInTheDocument();
    expect(mockProps.guardarBusquedaLetra).not.toHaveBeenCalled();
  });

  it('llama a guardarBusquedaLetra con los datos correctos al enviar', async () => {
    render(<Formulario {...mockProps} />);
    await userEvent.type(screen.getByPlaceholderText('Ej: Coldplay'), 'Coldplay');
    await userEvent.type(screen.getByPlaceholderText('Ej: Yellow'), 'Yellow');
    await userEvent.click(screen.getByRole('button', { name: 'Buscar' }));
    expect(mockProps.guardarBusquedaLetra).toHaveBeenCalledOnce();
    expect(mockProps.guardarBusquedaLetra).toHaveBeenCalledWith({
      artista: 'Coldplay',
      cancion: 'Yellow',
    });
  });

  it('no envía si solo uno de los campos está relleno', async () => {
    render(<Formulario {...mockProps} />);
    await userEvent.type(screen.getByPlaceholderText('Ej: Coldplay'), 'Coldplay');
    await userEvent.click(screen.getByRole('button', { name: 'Buscar' }));
    expect(mockProps.guardarBusquedaLetra).not.toHaveBeenCalled();
    expect(screen.getByText('Todos los campos son obligatorios')).toBeInTheDocument();
  });

  it('deshabilita el botón y cambia el texto cuando cargando es true', () => {
    render(<Formulario {...mockProps} cargando={true} />);
    const button = screen.getByRole('button', { name: 'Buscando...' });
    expect(button).toBeDisabled();
  });

  it('llama a limpiarError al escribir en el input de artista', async () => {
    render(<Formulario {...mockProps} />);
    await userEvent.type(screen.getByPlaceholderText('Ej: Coldplay'), 'C');
    expect(mockProps.limpiarError).toHaveBeenCalled();
  });

  it('limpia el error de campos al empezar a escribir', async () => {
    render(<Formulario {...mockProps} />);
    await userEvent.click(screen.getByRole('button', { name: 'Buscar' }));
    expect(screen.getByText('Todos los campos son obligatorios')).toBeInTheDocument();
    await userEvent.type(screen.getByPlaceholderText('Ej: Coldplay'), 'C');
    expect(screen.queryByText('Todos los campos son obligatorios')).not.toBeInTheDocument();
  });
});
