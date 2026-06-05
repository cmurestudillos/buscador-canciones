import { useState, useRef } from 'react';
import type { Busqueda } from '../types';

interface FormularioProps {
  guardarBusquedaLetra: (busqueda: Busqueda) => void;
  cargando: boolean;
  limpiarError: () => void;
}

const Formulario = ({ guardarBusquedaLetra, cargando, limpiarError }: FormularioProps) => {
  const [busqueda, guardarBusqueda] = useState<Busqueda>({ artista: '', cancion: '' });
  const [errorCampos, setErrorCampos] = useState(false);
  // Guardia síncrona: bloquea doble-submit durante el ciclo de render
  // antes de que `cargando` se haga true en el estado de React
  const enviando = useRef(false);

  const { artista, cancion } = busqueda;

  const actualizarState = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Limpia el error de la API al empezar a escribir una nueva búsqueda
    limpiarError();
    setErrorCampos(false);
    guardarBusqueda({ ...busqueda, [e.target.name]: e.target.value });
  };

  const buscarInformacion = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (enviando.current || cargando) return;

    if (artista.trim() === '' || cancion.trim() === '') {
      setErrorCampos(true);
      return;
    }

    enviando.current = true;
    setErrorCampos(false);
    guardarBusquedaLetra(busqueda);
    // React procesará el estado y activará `cargando` antes de los 300ms;
    // el ref solo cubre la ventana de doble-clic antes de ese render
    setTimeout(() => {
      enviando.current = false;
    }, 300);
  };

  return (
    <header className="app-header">
      <div className="container">
        <div className="logo-wrapper">
          <div className="eq-bars">
            <div className="eq-bar"></div>
            <div className="eq-bar"></div>
            <div className="eq-bar"></div>
            <div className="eq-bar"></div>
            <div className="eq-bar"></div>
          </div>
          <h1>Buscador de Canciones</h1>
        </div>
        {errorCampos && <div className="alert-error">Todos los campos son obligatorios</div>}
        <form onSubmit={buscarInformacion}>
          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label htmlFor="artista">Artista</label>
              <input
                type="text"
                className="form-control"
                id="artista"
                name="artista"
                placeholder="Ej: Coldplay"
                onChange={actualizarState}
                value={artista}
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="cancion">Canci&oacute;n</label>
              <input
                type="text"
                className="form-control"
                id="cancion"
                name="cancion"
                placeholder="Ej: Yellow"
                onChange={actualizarState}
                value={cancion}
              />
            </div>
          </div>
          <button type="submit" className="btn-search" disabled={cargando}>
            {cargando ? 'Buscando...' : 'Buscar'}
          </button>
        </form>
      </div>
    </header>
  );
};

export default Formulario;
