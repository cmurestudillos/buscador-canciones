interface CancionProps {
  letra: string;
}

const Cancion = ({ letra }: CancionProps) => {
  if (!letra) return null;

  return (
    <div className="lyrics-card">
      <h2>Letra de la Canci&oacute;n</h2>
      <p className="letra">{letra}</p>
    </div>
  );
};

export default Cancion;
