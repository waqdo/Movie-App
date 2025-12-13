import axios from 'axios';
import Config from 'react-native-config';
// Replace with your TMDB API key
const API_KEY = Config.API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

// Create axios instance
export const tmdbApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${API_KEY}`, // If using bearer token
  },
});