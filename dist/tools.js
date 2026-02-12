"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.search_movie = search_movie;
exports.popularTool = popularTool;
exports.now_playing_movie = now_playing_movie;
exports.movie_detail = movie_detail;
exports.cast_list = cast_list;
function search_movie(server) {
    const imdbApi = new imdbApi_js_1.IMDBApi();
    server.tool('search_movie', 'Search the movies', {
        query: zod_1.z.string().describe('Search query string'),
        page: zod_1.z.number().int().describe('Page number').default(1),
        language: zod_1.z.string().describe('Language code, e.g. en-US').default('en-US'),
        year: zod_1.z.number().int().optional().describe('Year of release (optional, default empty)'),
    }, async ({ query, page, language, year }) => {
        try {
            const data = await imdbApi.searchMovies(query, language, page, year);
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify(data, null, 2),
                    },
                ],
            };
        }
        catch (error) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `Error: ${error.message}`,
                    },
                ],
            };
        }
    });
}
const zod_1 = require("zod");
const imdbApi_js_1 = require("./imdbApi.js");
function popularTool(server) {
    const imdbApi = new imdbApi_js_1.IMDBApi();
    server.tool('popular_movie', 'List of the popular movie', {
        language: zod_1.z.string().describe('Language code, e.g. en-US').default('en-US'),
        page: zod_1.z.number().int().describe('Page number').default(1),
    }, async ({ language, page }) => {
        try {
            const data = await imdbApi.getPopularMovies(language, page);
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify(data, null, 2),
                    },
                ],
            };
        }
        catch (error) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `Error: ${error.message}`,
                    },
                ],
            };
        }
    });
}
function now_playing_movie(server) {
    const imdbApi = new imdbApi_js_1.IMDBApi();
    server.tool('now_playing_movie', 'What movies are currently available and playing in theaters?', {}, async () => {
        try {
            const data = await imdbApi.getNowPlayingMovies();
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify(data, null, 2),
                    },
                ],
            };
        }
        catch (error) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `Error: ${error.message}`,
                    },
                ],
            };
        }
    });
}
function movie_detail(server) {
    const imdbApi = new imdbApi_js_1.IMDBApi();
    server.tool('movie_detail', 'Show the movie detail information', {
        movie_id: zod_1.z.number().int().describe('Movie ID'),
        language: zod_1.z.string().describe('Language code, e.g. en-US').default('en-US'),
    }, async ({ movie_id, language }) => {
        try {
            const data = await imdbApi.getMovieDetail(movie_id, language);
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify(data, null, 2),
                    },
                ],
            };
        }
        catch (error) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `Error: ${error.message}`,
                    },
                ],
            };
        }
    });
}
function cast_list(server) {
    const imdbApi = new imdbApi_js_1.IMDBApi();
    server.tool('cast_list', 'Show the movie cast list and crew list', {
        movie_id: zod_1.z.number().int().describe('Movie ID'),
        language: zod_1.z.string().describe('Language code, e.g. en-US').default('en-US'),
    }, async ({ movie_id, language }) => {
        try {
            const data = await imdbApi.getMovieCredits(movie_id, language);
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify(data, null, 2),
                    },
                ],
            };
        }
        catch (error) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `Error: ${error.message}`,
                    },
                ],
            };
        }
    });
}
//# sourceMappingURL=tools.js.map