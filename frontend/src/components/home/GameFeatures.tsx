
import { motion } from 'framer-motion';
import { Swords, BookOpen, Globe2, LayersIcon } from 'lucide-react';

const features = [
    {
        icon: <LayersIcon size={36} />,
        title: 'Monte seu Deck',
        description: 'Combine cartas de personagens, magias e terrenos para construir a estratégia perfeita.',
        color: 'text-violet-400',
        glow: 'group-hover:shadow-[0_0_30px_rgba(167,139,250,0.3)]',
        border: 'group-hover:border-violet-500/60',
    },
    {
        icon: <Swords size={36} />,
        title: 'Batalhas Estratégicas',
        description: 'Enfrente outros jogadores em combates 1v1 onde cada decisão molda o resultado.',
        color: 'text-red-400',
        glow: 'group-hover:shadow-[0_0_30px_rgba(248,113,113,0.3)]',
        border: 'group-hover:border-red-500/60',
    },
    {
        icon: <BookOpen size={36} />,
        title: 'Lore Profundo',
        description: 'Cinco facções em guerra pelo controle de Arkhon. Cada carta conta uma história.',
        color: 'text-amber-400',
        glow: 'group-hover:shadow-[0_0_30px_rgba(251,191,36,0.3)]',
        border: 'group-hover:border-amber-500/60',
    },
    {
        icon: <Globe2 size={36} />,
        title: 'Mundo Vivo',
        description: 'Terrenos mudam as regras do combate. Domine a geografia para dominar o inimigo.',
        color: 'text-emerald-400',
        glow: 'group-hover:shadow-[0_0_30px_rgba(52,211,153,0.3)]',
        border: 'group-hover:border-emerald-500/60',
    },
];

export const GameFeatures = () => {
    return (
        <section className="bg-black py-28 relative overflow-hidden">
            {/* Subtle grid bg */}
            <div className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-earendel-purple font-bold tracking-[0.3em] uppercase text-sm mb-4 block">
                        Por que jogar?
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                        Um Jogo de Cartas Diferente
                    </h2>
                </motion.div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`
                                group relative p-8 border border-white/10 rounded-sm
                                bg-white/[0.03] hover:bg-white/[0.06]
                                transition-all duration-400 cursor-default
                                ${feature.glow} ${feature.border}
                            `}
                        >
                            {/* Icon */}
                            <div className={`${feature.color} mb-6 transition-transform duration-300 group-hover:scale-110`}>
                                {feature.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-white mb-3 tracking-wide">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.description}
                            </p>

                            {/* Corner accent */}
                            <div className={`absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-white/0 group-hover:border-white/20 transition-all duration-300`} />
                            <div className={`absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-white/0 group-hover:border-white/20 transition-all duration-300`} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
