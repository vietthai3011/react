export const TRENDING_TABS = [
    {
        id: "all",
        name: "All",
        url: "https://api.themoviedb.org/3/trending/all/day?language=vi-VN",
    },
    {
        id: "movie",
        name: "Movie",
        url: "https://api.themoviedb.org/3/trending/movie/day?language=vi-VN",
    },
    {
        id: "tv",
        name: "TV Show",
        url: "https://api.themoviedb.org/3/trending/tv/day?language=vi-VN",
    },
];

export const RATING_TABS = [
    {
        id: "movie",
        name: "Movie",
        url: "https://api.themoviedb.org/3/movie/top_rated?language=vi-VN&page=1",
    },
    {
        id: "tv",
        name: "TV Show",
        url: "https://api.themoviedb.org/3/tv/top_rated?language=vi-VN&page=1",
    },
];
