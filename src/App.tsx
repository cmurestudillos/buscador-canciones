import { Fragment, useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import Formulario from './components/Formulario';
import Cancion from './components/Cancion';
import Info from './components/Info';
import Footer from './components/Footer';
import Spinner from './components/Spinner';
import type { Busqueda, ArtistInfo, LyricsApiResponse, AudioDbResponse } from './types';

function App() {
  const [busquedaletra, guardarBusquedaLetra] = useState<Busqueda | null>(null);
  const [letra, guardarLetra] = useState('');
  const [info, guardarInfo] = useState<ArtistInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (!busquedaletra) return;

    const consultarApiLetra = async () => {
      const { artista, cancion } = busquedaletra;
      const url = `https://api.lyrics.ovh/v1/${artista}/${cancion}`;
      const url2 = `https://www.theaudiodb.com/api/v1/json/2/search.php?s=${artista}`;

      setCargando(true);
      setError(null);
      guardarLetra('');
      guardarInfo(null);

      try {
        const [respLetra, respInfo] = await Promise.all([
          axios.get<LyricsApiResponse>(url),
          axios.get<AudioDbResponse>(url2),
        ]);
        guardarLetra(respLetra.data.lyrics ?? '');
        guardarInfo(respInfo.data.artists?.[0] ?? null);
      } catch {
        setError('No se encontraron resultados. Verifica el artista y la canción.');
      } finally {
        setCargando(false);
      }
    };

    consultarApiLetra();
    // `info` eliminado del array de dependencias — causaba bucle infinito:
    // guardarInfo() → info cambia → useEffect se re-ejecuta → bucle
  }, [busquedaletra]);

  return (
    <Fragment>
      <Formulario
        guardarBusquedaLetra={guardarBusquedaLetra}
        cargando={cargando}
        limpiarError={() => setError(null)}
      />
      <main className="main-content">
        <div className="container">
          {error && <p className="alert alert-danger text-center">{error}</p>}
          {cargando ? (
            <Spinner />
          ) : (
            <div className="row">
              <div className="col-md-6">
                <Info info={info} />
              </div>
              <div className="col-md-6">
                <Cancion letra={letra} />
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </Fragment>
  );
}

export default App;
