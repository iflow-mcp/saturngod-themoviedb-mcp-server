export declare class IMDBApi {
    searchMovies(query: string, language?: string, page?: number, year?: number): Promise<any>;
    private baseUrl;
    private token;
    constructor();
    getPopularMovies(language?: string, page?: number): Promise<any>;
    getMovieDetail(movie_id: number, language?: string): Promise<any>;
    getNowPlayingMovies(language?: string, page?: number): Promise<any>;
    getMovieCredits(movie_id: number, language?: string): Promise<any>;
}
//# sourceMappingURL=imdbApi.d.ts.map