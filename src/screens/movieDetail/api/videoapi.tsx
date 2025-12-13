import { tmdbApi } from '../../../utils/baseUrl';
import Config from 'react-native-config';

export const fetchMovieVideos = async (movieId: number) => {
  try {
    const res = await tmdbApi.get(`/movie/${movieId}/videos`, {
      params: { api_key: Config.API_KEY },
    });

    const trailer = res.data.results.find(
      v =>
        v.type?.toLowerCase() === 'trailer' &&
        v.site?.toLowerCase() === 'youtube'
    );

    return trailer?.key ?? null;
  } catch {
    return null;
  }
};

