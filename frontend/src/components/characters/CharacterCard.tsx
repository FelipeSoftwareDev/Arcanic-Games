
import { motion } from 'framer-motion';
import type { CharacterData } from '../../data/characters';
import { getFactionColors } from '../../utils/factionStyles';

interface CharacterCardProps {
    character: CharacterData;
    onClick: () => void;
}

export const CharacterCard = ({ character, onClick }: CharacterCardProps) => {
    const styles = getFactionColors(character.faction);

    return (
        <motion.div
            whileHover={{ y: -10, scale: 1.02 }}
            onClick={onClick}
            className={`
        relative group cursor-pointer rounded-sm overflow-hidden 
        border border-white/10 ${styles.glow} transition-all duration-300
      `}
        >
            {/* Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-b ${styles.gradient} opacity-0 group-hover:opacity-40 transition-opacity duration-500`} />

            {/* Image Container */}
            <div className="relative aspect-[3/4] overflow-hidden">
                <img
                    src={character.imageUrl}
                    alt={character.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />

                {/* Overlay Gradient at bottom for text readability */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/60 to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 w-full p-4">
                <span className={`text-xs font-bold tracking-widest uppercase ${styles.text} mb-1 block`}>
                    {character.faction}
                </span>
                <h3 className="text-2xl font-bold text-white mb-1 font-serif tracking-wide">
                    {character.name}
                </h3>
                <p className="text-gray-300 text-xs italic opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    "{character.title}"
                </p>
            </div>

            {/* Border Highlight on Hover */}
            <div className={`absolute inset-0 border-2 ${styles.border} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-sm pointer-events-none`} />
        </motion.div>
    );
};
