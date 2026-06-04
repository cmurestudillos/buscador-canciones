export interface Busqueda {
  artista: string;
  cancion: string;
}

export interface ArtistInfo {
  strArtistThumb?: string | null;
  strGenre?: string | null;
  strBiographyES?: string | null;
  strBiography?: string | null;
  strFacebook?: string | null;
  strTwitter?: string | null;
  strLastFMChart?: string | null;
}

export interface LyricsApiResponse {
  lyrics?: string;
  error?: string;
}

export interface AudioDbResponse {
  artists: ArtistInfo[] | null;
}
