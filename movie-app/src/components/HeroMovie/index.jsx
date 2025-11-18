import { useEffect, useRef, useState } from "react";

import Indicator from "./Indicator";
import Movie from "./Movie";

export const KEY =
    "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMzg0NGQ3OGE4NTBmODAxYWQwMmQwNzI0OWUxYTA0NyIsIm5iZiI6MTc2MDQ0OTAxNC4xNTEsInN1YiI6IjY4ZWU1MWY2ZDI5Mzg3YjNkYWQ2OTYxZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Tkz-qrALKEb_eiahUIuPopiLS202n1qsgMgBvqQWk0Y";

function HeroMovie() {
    const [movies, setMovies] = useState([]);
    const [activeMovieId, setActiveMovieId] = useState();
    const containerRef = useRef(null);

    useEffect(() => {
        async function fetchData() {
            const res = await fetch(
                "https://api.themoviedb.org/3/movie/popular?page=2&language=vi-VN",
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${KEY}`,
                        accept: "application/json",
                    },
                },
            );
            const data = await res.json();

            const popularMovie = data.results.slice(13, 17);

            setMovies(popularMovie);
            setActiveMovieId(popularMovie[0].id);

            // ✅ preload tất cả ảnh
            popularMovie.forEach((movie) => {
                const img = new Image();
                img.src = "https://image.tmdb.org/t/p/original" + movie.backdrop_path;
            });
        }

        fetchData();
    }, []);

    // scroll mượt khi activeMovieId đổi
    useEffect(() => {
        if (!containerRef.current || !movies.length) return;
        const index = movies.findIndex((m) => m.id === activeMovieId);
        if (index >= 0) {
            const width = containerRef.current.clientWidth;
            containerRef.current.scrollTo({
                left: width * index,
                behavior: "smooth",
            });
        }

        // Auto chuyển movie sau 2 giây
        const timer = setTimeout(() => {
            const nextIndex = (index + 1) % movies.length;
            setActiveMovieId(movies[nextIndex].id);
        }, 2000);

        return () => clearTimeout(timer);
    }, [activeMovieId, movies]);

    if (!movies.length) return "Loading...";

    return (
        <section className="relative z-0 overflow-hidden text-white">
            <div ref={containerRef} className="flex overflow-x-hidden">
                {movies.map((movie) => (
                    <Movie key={movie.id} movie={movie} />
                ))}
            </div>

            <Indicator
                movieIds={movies.map((m) => m.id)}
                activeMovieId={activeMovieId}
                setActiveMovieId={setActiveMovieId}
            />
        </section>
    );
}

export default HeroMovie;
