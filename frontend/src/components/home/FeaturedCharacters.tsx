
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FEATURED_CHARACTERS } from '../../data/characters';
import { getFactionColors } from '../../utils/factionStyles';
import { ArrowRight } from 'lucide-react';

const factionGlowStyle: Record<string, string> = {
    Abismo: '0 0 40px rgba(255,77,77,0.35)',
    Aethelgard: '0 0 40px rgba(0,255,255,0.25)',
    Elysium: '0 0 40px rgba(255,215,0,0.30)',
    Lumaine: '0 0 40px rgba(224,224,224,0.20)',
    Necropolis: '0 0 40px rgba(157,0,255,0.35)',
};

export const FeaturedCharacters = () => {
    return (
        <section className="relative py-28 bg-earendel-dark overflow-hidden">
            {/* Background glow blobs */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-900/15 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Header */}
                <div className="flex items-end justify-between mb-14 border-b border-white/10 pb-5">
                    <div>
                        <span className="text-earendel-purple font-bold tracking-[0.3em] uppercase text-sm mb-3 block">
                            As Lendas do Mundo
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                            Personagens em Destaque
                        </h2>
                    </div>
                    <Link
                        to="/characters"
                        className="hidden md:flex items-center gap-2 text-earendel-purple hover:text-white transition-colors text-sm font-bold tracking-widest uppercase group"
                    >
                        Ver Todos
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Characters Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {FEATURED_CHARACTERS.map((char, index) => {
                        const styles = getFactionColors(char.faction);
                        const glowShadow = factionGlowStyle[char.faction] ?? '';

                        return (
                            <motion.div
                                key={char.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                                whileHover={{ y: -8, boxShadow: glowShadow }}
                                className="relative group rounded-sm overflow-hidden cursor-pointer border border-white/10 hover:border-white/30 transition-all duration-500"
                            >
                                <Link to="/characters">
                                    {/* Character image — portrait ratio */}
                                    <div className="relative aspect-[2/3] overflow-hidden">
                                        <img
                                            src={char.imageUrl}
                                            alt={char.name}
                                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                        />
                                        {/* gradient overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                                        {/* Faction colour tint */}
                                        <div className={`absolute inset-0 bg-gradient-to-b ${styles.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                                    </div>

                                    {/* Info overlay */}
                                    <div className="absolute bottom-0 left-0 w-full p-6">
                                        <span className={`text-xs font-bold tracking-[0.2em] uppercase ${styles.text} mb-2 block`}>
                                            {char.faction}
                                        </span>
                                        <h3 className="text-3xl font-bold text-white mb-1 font-serif">
                                            {char.name}
                                        </h3>
                                        <p className="text-gray-400 text-sm italic opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                                            {char.title}
                                        </p>

                                        {/* Role badge */}
                                        <span className="inline-block mt-3 px-3 py-1 bg-white/10 border border-white/20 text-white text-xs font-bold tracking-widest uppercase rounded-full">
                                            {char.role}
                                        </span>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Mobile CTA */}
                <div className="md:hidden mt-10 text-center">
                    <Link
                        to="/characters"
                        className="inline-flex items-center gap-2 text-earendel-purple border border-earendel-purple px-6 py-3 hover:bg-earendel-purple hover:text-white transition-all font-bold tracking-wider uppercase text-sm"
                    >
                        Ver Todos os Personagens <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    );
};
