
import { motion } from 'framer-motion';
import { X, Shield, Sword, Diamond } from 'lucide-react';
import type { CharacterData } from '../../data/characters';
import { getFactionColors } from '../../utils/factionStyles';

interface CharacterDetailProps {
    character: CharacterData;
    onClose: () => void;
}

export const CharacterDetail = ({ character, onClose }: CharacterDetailProps) => {
    const styles = getFactionColors(character.faction);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                onClick={onClose}
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`
          relative w-full max-w-4xl bg-gray-900 border ${styles.border} 
          rounded-sm overflow-hidden shadow-2xl flex flex-col md:flex-row
        `}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 text-white/50 hover:text-white transition-colors"
                >
                    <X size={32} />
                </button>

                {/* Left: Image */}
                <div className="w-full md:w-1/2 relative min-h-[300px] md:min-h-[500px]">
                    <img
                        src={character.imageUrl}
                        alt={character.name}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-gray-900 via-transparent to-transparent" />
                </div>

                {/* Right: Info */}
                <div className="w-full md:w-1/2 p-8 flex flex-col justify-center bg-gray-900/50 backdrop-blur-md">
                    <div className="mb-6">
                        <span className={`text-sm font-bold tracking-[0.2em] uppercase ${styles.text}`}>
                            {character.faction}
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-1">
                            {character.name}
                        </h2>
                        <p className="text-xl text-gray-400 font-light italic">
                            {character.title}
                        </p>
                    </div>

                    <p className="text-gray-300 leading-relaxed mb-8">
                        {character.description}
                    </p>

                    <div className="bg-black/40 p-6 rounded border border-white/5 mb-8">
                        <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-4">Estatísticas</h3>
                        <div className="grid grid-cols-3 gap-6">
                            <div className="flex flex-col items-center">
                                <Sword size={24} className="text-red-500 mb-2" />
                                <span className="text-2xl font-bold text-white">{character.stats.attack}</span>
                                <span className="text-xs text-gray-500 uppercase">Ataque</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <Shield size={24} className="text-blue-500 mb-2" />
                                <span className="text-2xl font-bold text-white">{character.stats.health}</span>
                                <span className="text-xs text-gray-500 uppercase">Vida</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <Diamond size={24} className="text-emerald-500 mb-2" />
                                <span className="text-lg font-bold text-white">{character.stats.difficulty}</span>
                                <span className="text-xs text-gray-500 uppercase">Dificuldade</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto">
                        <p className="text-sm text-gray-500 italic border-l-2 border-white/10 pl-4 py-2">
                            "{character.loreSnippet}"
                        </p>
                    </div>
                </div>

            </motion.div>
        </div>
    );
};
