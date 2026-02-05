import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY || 'demo_key';
const BASE_URL = 'https://api.themoviedb.org/3';

const tmdbApi = axios.create({
    baseURL: BASE_URL,
    params: {
        api_key: API_KEY,
    },
});

export const api = {
    // Search movies
    async searchMovies(query) {
        if (!query) return [];
        const response = await tmdbApi.get('/search/movie', {
            params: { query },
        });
        return response.data.results;
    },

    // Get movie details with videos
    async getMovieDetails(movieId) {
        const response = await tmdbApi.get(`/movie/${movieId}`, {
            params: {
                append_to_response: 'videos,credits,similar,recommendations',
            },
        });
        return response.data;
    },
};
