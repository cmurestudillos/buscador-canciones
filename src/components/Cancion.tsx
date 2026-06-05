interface CancionProps {
  letra: string;
}

const Cancion = ({ letra }: CancionProps) => {
  if (!letra) return null;

  return (
    <div className="lyrics-card">
      <div className="lyrics-header">
        <i className="fas fa-music"></i>
        <h2>Letra de la Canci&oacute;n</h2>
      </div>
      <div className="lyrics-body">
        <p className="letra">{letra}</p>
      </div>
    </div>
  );
};

export default Cancion;
