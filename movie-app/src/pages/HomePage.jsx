import { RATING_TABS, TRENDING_TABS } from "../libs/constants";

import Header from "../components/Header";
import HeroMovie from "../components/HeroMovie";
import MediaList from "../components/MediaList";

function HomePage() {
    return (
        <>
            <Header />
            <HeroMovie />
            <main className="bg-black px-10 py-20 text-white">
                <MediaList title="Trending" tabs={TRENDING_TABS} />
                <MediaList title="Rating" tabs={RATING_TABS} />
            </main>
        </>
    );
}

export default HomePage;
