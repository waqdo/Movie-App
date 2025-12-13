import { tmdbApi } from '../../../utils/baseUrl';
import Config from 'react-native-config';

export const fetchMovies = async () => {
  console.log(Config.API_KEY, 'api key'); // Debugging line
  try {
    const response = await tmdbApi.get('/movie/upcoming', {
        params: {
            api_key: Config.API_KEY,
            language: 'en',
        }
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};
