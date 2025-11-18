import React from "react";

function Indicator({ activeMovieId, setActiveMovieId, movieIds }) {
    return (
        <div className="absolute right-8 bottom-[9%] z-50 lg:right-20">
            <ul className="flex items-center gap-2 md:gap-4">
                {movieIds.map((id) => (
                    <li
                        key={id}
                        className="cursor-pointer py-2"
                        onClick={() => setActiveMovieId(id)}
                    >
                        <p
                            className={`h-1 w-6 md:w-8 lg:w-12 ${activeMovieId === id ? "bg-slate-100" : "bg-slate-600"}`}
                        ></p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default React.memo(Indicator);
