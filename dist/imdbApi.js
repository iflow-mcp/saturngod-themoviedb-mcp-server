"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IMDBApi = void 0;
const axios_1 = __importDefault(require("axios"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
class IMDBApi {
    async searchMovies(query, language = 'en-US', page = 1, year) {
        let url = `${this.baseUrl}/search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=${language}&page=${page}`;
        if (year !== undefined && year !== null) {
            url += `&year=${year}`;
        }
        try {
            const response = await axios_1.default.get(url, {
                headers: {
                    Authorization: `Bearer ${this.token}`,
                    accept: 'application/json',
                },
            });
            return response.data;
        }
        catch (error) {
            throw new Error(error?.response?.data?.status_message || error.message);
        }
    }
    constructor() {
        this.baseUrl = 'https://api.themoviedb.org/3';
        this.token = process.env.token || '';
        if (!this.token) {
            throw new Error('TMDB token not found in .env');
        }
    }
    async getPopularMovies(language = 'en-US', page = 1) {
        const url = `${this.baseUrl}/movie/popular?language=${language}&page=${page}`;
        try {
            const response = await axios_1.default.get(url, {
                headers: {
                    Authorization: `Bearer ${this.token}`,
                    accept: 'application/json',
                },
            });
            return response.data;
        }
        catch (error) {
            throw new Error(error?.response?.data?.status_message || error.message);
        }
    }
    async getMovieDetail(movie_id, language = 'en-US') {
        const url = `${this.baseUrl}/movie/${movie_id}?language=${language}`;
        try {
            const response = await axios_1.default.get(url, {
                headers: {
                    Authorization: `Bearer ${this.token}`,
                    accept: 'application/json',
                },
            });
            return response.data;
        }
        catch (error) {
            throw new Error(error?.response?.data?.status_message || error.message);
        }
    }
    async getNowPlayingMovies(language = 'en-US', page = 1) {
        const url = `${this.baseUrl}/movie/now_playing?language=${language}&page=${page}`;
        try {
            const response = await axios_1.default.get(url, {
                headers: {
                    Authorization: `Bearer ${this.token}`,
                    accept: 'application/json',
                },
            });
            return response.data;
        }
        catch (error) {
            throw new Error(error?.response?.data?.status_message || error.message);
        }
    }
    async getMovieCredits(movie_id, language = 'en-US') {
        const url = `${this.baseUrl}/movie/${movie_id}/credits?language=${language}`;
        try {
            const response = await axios_1.default.get(url, {
                headers: {
                    Authorization: `Bearer ${this.token}`,
                    accept: 'application/json',
                },
            });
            return response.data;
        }
        catch (error) {
            throw new Error(error?.response?.data?.status_message || error.message);
        }
    }
}
exports.IMDBApi = IMDBApi;
//# sourceMappingURL=imdbApi.js.map