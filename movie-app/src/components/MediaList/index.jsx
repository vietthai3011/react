import MediaFilterBar from "./MediaFilterBar";
import MovieList from "./MovieList";
import { useState } from "react";

export default function MediaList({ title, tabs }) {
    const [selectedFilterId, setSelectedFilterId] = useState(tabs[0].id);

    function handleSelect(filterId) {
        setSelectedFilterId(filterId);
    }

    return (
        <div className="mb-20">
            <section className="flex items-center gap-10">
                <h2 className="text-2xl font-bold xl:text-4xl">{title}</h2>
                <MediaFilterBar
                    selectedFilterId={selectedFilterId}
                    onSelect={handleSelect}
                    tabs={tabs}
                />
            </section>

            <MovieList selectedFilterId={selectedFilterId} tabs={tabs} />
        </div>
    );
}
