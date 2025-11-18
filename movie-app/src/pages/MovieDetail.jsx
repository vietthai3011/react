import { useEffect, useState } from "react";

import CircularProgressBar from "../components/CircularProgressBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { useParams } from "react-router";

function MovieDetail() {
    let { id } = useParams();

    const [movie, setMovie] = useState();

    useEffect(() => {
        const url = `https://api.themoviedb.org/3/movie/${id}?language=vi-VN&append_to_response=release_dates`;
        const options = {
            method: "GET",
            headers: {
                accept: "application/json",
                Authorization:
                    "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMzg0NGQ3OGE4NTBmODAxYWQwMmQwNzI0OWUxYTA0NyIsIm5iZiI6MTc2MDQ0OTAxNC4xNTEsInN1YiI6IjY4ZWU1MWY2ZDI5Mzg3YjNkYWQ2OTYxZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Tkz-qrALKEb_eiahUIuPopiLS202n1qsgMgBvqQWk0Y",
            },
        };

        fetch(url, options)
            .then((res) => res.json())
            .then((data) => setMovie(data))
            .catch((err) => console.error(err));
    }, [id]);

    if (!movie) return <h1 className="mt-10 text-center text-3xl">Loading</h1>;

    console.log(movie);

    return (
        <div className="relative w-full">
            <div className="absolute inset-0 brightness-[.2]">
                <img
                    src={"https://image.tmdb.org/t/p/original" + movie.backdrop_path}
                    alt="name"
                    className="w-full"
                />
            </div>

            <div className="relative z-10 mx-auto flex h-[500px] max-w-screen items-start gap-6 p-6 text-white">
                <div className="h-full max-w-full flex-1">
                    <img
                        src={"https://image.tmdb.org/t/p/original" + movie.poster_path}
                        alt="name"
                        className="inline-block h-full w-full object-contain"
                    />
                </div>
                <div className="flex-2">
                    <p className="mb-2 text-2xl font-bold">{movie.title}</p>
                    <div className="flex items-center gap-4">
                        <span className="border border-gray-400 p-1 text-gray-400">G</span>
                        <p>2024-07-11</p>
                        <p>{movie.genres.map((genre) => genre.name).join(", ")}</p>
                    </div>
                    <div className="mt-4 flex items-center gap-4">
                        <div className="relative flex items-center gap-2">
                            <CircularProgressBar score={73} />
                            rating
                        </div>
                        <button>
                            <FontAwesomeIcon icon={faPlay} style={{ color: "#fff" }} />
                            Trailer
                        </button>
                    </div>

                    <div className="mt-4">
                        <p className="mb-2 text-xl font-bold">Overview</p>
                        <p>{movie.overview}</p>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-8">
                        <div>
                            <p className="font-bold">Director</p>
                            <p>Jenifer Phang</p>
                        </div>

                        <div>
                            <p className="font-bold">Writer</p>
                            <p>Dan Frey, Russell Sommer</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieDetail;
