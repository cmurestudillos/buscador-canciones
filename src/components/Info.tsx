import type { ArtistInfo } from '../types';

interface InfoProps {
  info: ArtistInfo | null;
}

const Info = ({ info }: InfoProps) => {
  if (!info) return null;

  const { strArtistThumb, strGenre, strBiographyES, strBiography, strFacebook, strTwitter, strLastFMChart } = info;

  const biography = strBiographyES || strBiography;

  return (
    <div className="info-card card">
      <div className="card-header">
        <h3>Informaci&oacute;n del Artista</h3>
      </div>
      <div className="card-body">
        {strArtistThumb && <img src={strArtistThumb} alt="Foto del artista" />}
        {strGenre && (
          <p className="mb-3">
            <span className="section-label d-block">G&eacute;nero</span>
            <span className="genre-badge">{strGenre}</span>
          </p>
        )}
        {biography && (
          <div className="mb-3">
            <p className="section-label">Biograf&iacute;a</p>
            <p className="bio-text">{biography}</p>
          </div>
        )}
        {(strFacebook || strTwitter || strLastFMChart) && (
          <div className="social-icons">
            {strFacebook && (
              <a href={`https://${strFacebook}`} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-facebook"></i>
              </a>
            )}
            {strTwitter && (
              <a href={`https://${strTwitter}`} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-twitter"></i>
              </a>
            )}
            {strLastFMChart && (
              <a href={strLastFMChart} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-lastfm"></i>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Info;
