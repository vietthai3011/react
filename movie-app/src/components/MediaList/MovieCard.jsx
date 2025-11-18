import CircularProgressBar from "../CircularProgressBar";

function MovieCard({ media }) {
    const {
        backdrop_path,
        title,
        name,
        vote_average,
        release_date,
        first_air_date,
        media_type,
    } = media;
    return (
        <article className="overflow-hidden rounded-lg border border-slate-800">
            <p>{media_type}</p>
            <img
                src={`https://image.tmdb.org/t/p/original/${backdrop_path}`}
                alt="Hello"
                className="h-60 w-full object-cover"
            />
            <div className="relative mt-2 px-4 py-2">
                <CircularProgressBar
                    score={Math.round(vote_average * 10)}
                    className="absolute top-[-18px]"
                />
                <h2 className="text-20 mt-2 line-clamp-1 xl:text-2xl">{title || name}</h2>
                <p className="text-slate-300">{release_date || first_air_date}</p>
            </div>
        </article>
    );
}

export default MovieCard;
