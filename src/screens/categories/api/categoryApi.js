
import { tmdbApi } from '../../../utils/baseUrl';
import Config from 'react-native-config';

const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

export const fetchCategoriesWithImages = async () => {
  try {
    const genreRes = await tmdbApi.get('/genre/movie/list', {
      params: {
        api_key: Config.API_KEY,
        language: 'en',
      },
    });

    const genres = genreRes.data.genres;

    const movieRes = await tmdbApi.get('/movie/upcoming', {
      params: {
        api_key: Config.API_KEY,
        language: 'en',
      },
    });
    const movies = movieRes.data.results;

    const finalGenres = genres.map((genre) => {
      const movie = movies.find((m) => m.genre_ids.includes(genre.id));
      
      return {
        ...genre,
        image: movie
          ? `${IMAGE_BASE}${movie.backdrop_path || movie.poster_path}`
          : null, // fallback
          movieTitle: movie ? movie.title : 'No Movie Found',
          movies: movies.filter((m) => m.genre_ids.includes(genre.id)),
      };
    });

    return finalGenres;
  } catch (error) {
    console.error('Error fetching categories with images:', error);
    throw error;
  }
};
