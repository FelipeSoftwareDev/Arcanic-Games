import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { CharacterCard } from '../components/characters/CharacterCard';
import { CharacterDetail } from '../components/characters/CharacterDetail';
import { ClassesSection } from '../components/classes/ClassesSection';
import { CHARACTERS } from '../data/characters';
import type { CharacterData, Faction, CharacterClass } from '../data/characters';

// Faction Filter Component
const FactionFilter = ({
    current,
    onSelect,
}: {
    current: Faction | 'Todos';
    onSelect: (f: Faction | 'Todos') => void;
}) => {
    const factions: (Faction | 'Todos')[] = ['Todos', 'Abismo', 'Aethelgard', 'Elysium', 'Lumaine', 'Necropolis'];

    return (
        <div className="flex flex-wrap justify-center gap-3 mb-4">
            {factions.map((f) => (
                <button
                    key={f}
                    onClick={() => onSelect(f)}
                    className={`
                        px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all
                        ${current === f
                            ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.5)]'
                            : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'}
                    `}
                >
                    {f}
                </button>
            ))}
        </div>
    );
};

// Class Filter Component
const ClassFilter = ({
    current,
    onSelect,
}: {
    current: CharacterClass | 'Todos';
    onSelect: (c: CharacterClass | 'Todos') => void;
}) => {
    const classes: (CharacterClass | 'Todos')[] = ['Todos', 'Guardião', 'Ravager', 'Místico'];

    const classColors: Record<string, string> = {
        Guardião: 'hover:border-blue-400 hover:text-blue-400',
        Ravager: 'hover:border-red-400 hover:text-red-400',
        Místico: 'hover:border-yellow-400 hover:text-yellow-400',
    };

    const activeClassColors: Record<string, string> = {
        Guardião: 'bg-blue-500/20 border-blue-400 text-blue-400',
        Ravager: 'bg-red-500/20 border-red-400 text-red-400',
        Místico: 'bg-yellow-500/20 border-yellow-400 text-yellow-400',
        Todos: 'bg-white text-black',
    };

    return (
        <div className="flex flex-wrap justify-center gap-3 mb-10">
            {classes.map((c) => (
                <button
                    key={c}
                    onClick={() => onSelect(c)}
                    className={`
                        px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all border
                        ${current === c
                            ? (activeClassColors[c] ?? 'bg-white text-black')
                            : `border-white/10 bg-white/5 text-gray-400 ${classColors[c] ?? 'hover:text-white'}`}
                    `}
                >
                    {c}
                </button>
            ))}
        </div>
    );
};

export const Characters = () => {
    const [selectedChar, setSelectedChar] = useState<CharacterData | null>(null);
    const [factionFilter, setFactionFilter] = useState<Faction | 'Todos'>('Todos');
    const [classFilter, setClassFilter] = useState<CharacterClass | 'Todos'>('Todos');

    const filteredChars = CHARACTERS.filter((c) => {
        const factionMatch = factionFilter === 'Todos' || c.faction === factionFilter;
        const classMatch = classFilter === 'Todos' || c.characterClass === classFilter;
        return factionMatch && classMatch;
    });

    return (
        <div className="min-h-screen bg-earendel-dark flex flex-col font-sans">
            <Header />

            <main className="flex-grow pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">

                {/* Page Header */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 mb-6">
                        Lendas de Earendel
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Conheça os campeões que moldam o destino do mundo. De guerreiros forjados em fogo a magos que manipulam o tempo, escolha sua lenda.
                    </p>
                </div>

                {/* Filters */}
                <div className="mb-12">
                    <p className="text-center text-xs text-gray-600 uppercase tracking-widest mb-3 font-bold">Por Facção</p>
                    <FactionFilter current={factionFilter} onSelect={setFactionFilter} />
                    <p className="text-center text-xs text-gray-600 uppercase tracking-widest mb-3 font-bold mt-6">Por Classe</p>
                    <ClassFilter current={classFilter} onSelect={setClassFilter} />
                </div>

                {/* Result count */}
                <p className="text-gray-600 text-sm mb-8 text-center">
                    {filteredChars.length} personagen{filteredChars.length !== 1 ? 's' : ''} encontrad{filteredChars.length !== 1 ? 'os' : 'o'}
                </p>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredChars.map((char) => (
                        <CharacterCard
                            key={char.id}
                            character={char}
                            onClick={() => setSelectedChar(char)}
                        />
                    ))}
                    {filteredChars.length === 0 && (
                        <div className="col-span-full text-center py-24 text-gray-600">
                            <p className="text-2xl mb-2">Nenhum personagem encontrado</p>
                            <p className="text-sm">Tente remover alguns filtros</p>
                        </div>
                    )}
                </div>

                {/* Classes Section */}
                <div id="classes" className="mt-32">
                    <ClassesSection />
                </div>

            </main>

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedChar && (
                    <CharacterDetail
                        character={selectedChar}
                        onClose={() => setSelectedChar(null)}
                    />
                )}
            </AnimatePresence>

            <Footer />
        </div>
    );
};
