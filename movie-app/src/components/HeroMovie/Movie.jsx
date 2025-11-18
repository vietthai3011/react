import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";

function Movie({ movie }) {
    const { title, overview, backdrop_path } = movie;

    return (
        <div key={movie.id} style={{ flexBasis: "100%" }} className="w-full shrink-0">
            <div className="relative">
                <img
                    src={"https://image.tmdb.org/t/p/original" + backdrop_path}
                    alt="tai-hinh-nen-dep-mien-phi"
                    className="relative inset-0 aspect-video max-h-screen w-full object-cover brightness-50 select-none"
                />
                <div className="absolute top-1/10 left-10 w-1/3 space-y-4">
                    <h1 className="font-bold sm:text-[2.2vw] xl:mb-10">{title}</h1>
                    <div>
                        <span className="mb-1 inline-block rounded-[4px] border-2 border-gray-500 p-1 text-gray-400 xl:text-2xl">
                            PG13
                        </span>
                        <p className="text-[1.2vw] opacity-60">2024-06-11</p>
                    </div>
                    <div className="hidden text-[1.4vw] sm:block">
                        <p className="mb-0.5 font-bold text-slate-200">Overview</p>
                        <p className="line-clamp-3 text-gray-300 lg:line-clamp-6 xl:line-clamp-[10]">
                            {overview}
                        </p>
                    </div>

                    <div className="items-center text-sm text-black md:text-lg">
                        <button className="cursor-pointer rounded bg-white px-4 py-2">
                            <FontAwesomeIcon icon={faPlay} />
                            Trailer
                        </button>
                        <button className="ml-1 cursor-pointer rounded bg-slate-300/35 px-4 py-2 text-white md:ml-3">
                            View Detail
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Movie;
