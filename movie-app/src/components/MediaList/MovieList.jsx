import { useEffect, useState } from "react";

import MovieCard from "./MovieCard";

function MovieList({ selectedFilterId, tabs }) {
    const [mediaList, setMediaList] = useState([]);

    console.log(mediaList);

    useEffect(() => {
        const url = tabs.filter((tab) => tab.id === selectedFilterId)[0].url;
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
            .then((data) => setMediaList(data.results))
            .catch((err) => console.error(err));
    }, [selectedFilterId, tabs]);

    if (!mediaList.length) return <p>Loading...</p>;

    return (
        <section className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-6">
            {mediaList.map((media) => {
                return <MovieCard key={media.id} media={media} />;
            })}
        </section>
    );
}

export default MovieList;
