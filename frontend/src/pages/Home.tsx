
import { Header } from '../components/layout/Header';
import { Hero } from '../components/home/Hero';
import { FeaturedCharacters } from '../components/home/FeaturedCharacters';
import { GameFeatures } from '../components/home/GameFeatures';
import { ClassesSection } from '../components/classes/ClassesSection';
import { GameCardPreview } from '../components/home/GameCardPreview';
import { NewsSection } from '../components/home/NewsSection';
import { CallToAction } from '../components/home/CallToAction';
import { Footer } from '../components/layout/Footer';

export const Home = () => {
    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-100 bg-earendel-dark">
            <Header />

            <main className="flex-grow">
                {/* 1 — Cinematic hero with video background */}
                <Hero />

                {/* 2 — Featured character showcase */}
                <FeaturedCharacters />

                {/* 3 — "Why play?" feature pillars */}
                <GameFeatures />

                {/* 4 — Classes display */}
                <ClassesSection />

                {/* 5 — Interactive card game preview */}
                <GameCardPreview />

                {/* 6 — Latest news */}
                <NewsSection />

                {/* 7 — CTA banner */}
                <CallToAction />
            </main>

            <Footer />
        </div>
    );
};
