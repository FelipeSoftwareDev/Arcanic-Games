
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CHARACTERS } from '../../data/characters';
import { Sword, Shield, ChevronLeft, ChevronRight } from 'lucide-react';

const PREVIEW_CHARS = CHARACTERS.slice(0, 5);

const factionColors: Record<string, { border: string; glow: string; text: string; bg: string }> = {
    Abismo: { border: '#ff4d4d', glow: 'rgba(255,77,77,0.45)', text: '#ff4d4d', bg: 'from-red-950/80 to-black' },
    Aethelgard: { border: '#00ffff', glow: 'rgba(0,255,255,0.35)', text: '#00ffff', bg: 'from-cyan-950/80 to-black' },
    Elysium: { border: '#ffd700', glow: 'rgba(255,215,0,0.40)', text: '#ffd700', bg: 'from-yellow-950/80 to-black' },
    Lumaine: { border: '#e0e0e0', glow: 'rgba(224,224,224,0.25)', text: '#e0e0e0', bg: 'from-gray-800/80 to-black' },
    Necropolis: { border: '#9d00ff', glow: 'rgba(157,0,255,0.45)', text: '#9d00ff', bg: 'from-purple-950/80 to-black' },
};

const classLabel: Record<string, string> = {
    Guardião: 'DEF',
    Ravager: 'ATK',
    Místico: 'SUP',
};

const classColor: Record<string, string> = {
    Guardião: '#4facfe',
    Ravager: '#ff5e57',
    Místico: '#ffd32a',
};

interface CardProps {
    char: (typeof PREVIEW_CHARS)[0];
    isFlipped: boolean;
    onFlip: () => void;
}

const GameCard = ({ char, isFlipped, onFlip }: CardProps) => {
    const colors = factionColors[char.faction] ?? factionColors.Lumaine;
    const cls = char.characterClass ?? 'Guardião';

    return (
        <div
            className="w-52 h-80 relative cursor-pointer"
            style={{ perspective: '1000px' }}
            onClick={onFlip}
        >
            <motion.div
                className="w-full h-full relative"
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.55, ease: 'easeInOut' }}
            >
                {/* ── FRONT ── */}
                <div
                    className="absolute inset-0 rounded-lg overflow-hidden flex flex-col"
                    style={{
                        backfaceVisibility: 'hidden',
                        border: `2px solid ${colors.border}`,
                        boxShadow: `0 0 20px ${colors.glow}`,
                        background: 'linear-gradient(to bottom, #0d0d0d, #020202)',
                    }}
                >
                    {/* header strip */}
                    <div className="px-3 py-2 flex items-center justify-between"
                        style={{ background: `${colors.border}22` }}>
                        <span className="text-[10px] font-black tracking-[0.2em] uppercase" style={{ color: colors.text }}>
                            {char.faction}
                        </span>
                        <span
                            className="text-[10px] font-black tracking-widest px-2 py-0.5 rounded-full"
                            style={{ background: `${classColor[cls]}22`, color: classColor[cls] }}
                        >
                            {classLabel[cls]}
                        </span>
                    </div>

                    {/* art */}
                    <div className="flex-1 overflow-hidden relative">
                        <img src={char.imageUrl} alt={char.name}
                            className="w-full h-full object-cover object-top" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    </div>

                    {/* name footer */}
                    <div className="px-3 pb-3 pt-1">
                        <p className="text-white font-bold text-sm tracking-wide leading-tight">{char.name}</p>
                        <p className="text-gray-500 text-[10px] italic truncate">{char.title}</p>
                    </div>
                </div>

                {/* ── BACK ── */}
                <div
                    className={`absolute inset-0 rounded-lg flex flex-col justify-between p-4 bg-gradient-to-b ${colors.bg}`}
                    style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                        border: `2px solid ${colors.border}`,
                        boxShadow: `0 0 20px ${colors.glow}`,
                    }}
                >
                    {/* Title */}
                    <div>
                        <p className="text-xs font-black tracking-[0.2em] uppercase mb-1" style={{ color: colors.text }}>
                            {char.faction}
                        </p>
                        <h4 className="text-lg font-bold text-white leading-tight">{char.name}</h4>
                        <p className="text-xs text-gray-400 italic mt-1">{char.title}</p>
                    </div>

                    {/* Stats */}
                    <div className="space-y-2">
                        <div>
                            <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                                <span className="flex items-center gap-1"><Sword size={10} /> ATAQUE</span>
                                <span>{char.stats.attack}/10</span>
                            </div>
                            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full rounded-full"
                                    style={{ background: '#ff5e57' }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${char.stats.attack * 10}%` }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                                <span className="flex items-center gap-1"><Shield size={10} /> VIDA</span>
                                <span>{char.stats.health}/10</span>
                            </div>
                            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full rounded-full"
                                    style={{ background: '#4facfe' }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${char.stats.health * 10}%` }}
                                    transition={{ duration: 0.5, delay: 0.3 }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Lore snippet */}
                    <p className="text-[10px] text-gray-400 italic leading-relaxed border-l border-white/20 pl-2">
                        "{char.loreSnippet.substring(0, 90)}..."
                    </p>

                    {/* Role badge */}
                    <span className="self-start text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 border rounded-full"
                        style={{ borderColor: colors.border, color: colors.text }}>
                        {char.role}
                    </span>
                </div>
            </motion.div>
        </div>
    );
};

export const GameCardPreview = () => {
    const [flipped, setFlipped] = useState<Record<number, boolean>>({});
    const [activeSlide, setActiveSlide] = useState(0);

    const toggleFlip = (id: number) =>
        setFlipped(prev => ({ ...prev, [id]: !prev[id] }));

    const prev = () => setActiveSlide(s => Math.max(0, s - 1));
    const next = () => setActiveSlide(s => Math.min(PREVIEW_CHARS.length - 3, s + 1));

    const visible = PREVIEW_CHARS.slice(activeSlide, activeSlide + 3);

    return (
        <section className="py-28 bg-earendel-dark relative overflow-hidden">
            {/* Decorative lines */}
            <div className="absolute inset-0 pointer-events-none opacity-10"
                style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, rgba(168,85,247,0.15) 0px, transparent 1px, transparent 80px)',
                }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-earendel-purple font-bold tracking-[0.3em] uppercase text-sm mb-4 block">
                        Sistema de Cartas
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                        Veja as Cartas em Ação
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Clique numa carta para revelar as estatísticas e habilidades do personagem.
                    </p>
                </motion.div>

                {/* Cards Carousel */}
                <div className="flex items-center justify-center gap-8">
                    {/* Prev button */}
                    <button
                        onClick={prev}
                        disabled={activeSlide === 0}
                        className="p-3 border border-white/10 rounded-full text-white/50 hover:text-white hover:border-white/30 disabled:opacity-20 transition-all"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    {/* Cards */}
                    <div className="flex gap-8 items-center justify-center">
                        <AnimatePresence mode="popLayout">
                            {visible.map((char, i) => (
                                <motion.div
                                    key={char.id}
                                    initial={{ opacity: 0, x: 40 }}
                                    animate={{
                                        opacity: 1,
                                        x: 0,
                                        scale: i === 1 ? 1.08 : 0.92,
                                        filter: i === 1 ? 'none' : 'brightness(0.7)',
                                    }}
                                    exit={{ opacity: 0, x: -40 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex-shrink-0"
                                >
                                    <GameCard
                                        char={char}
                                        isFlipped={!!flipped[char.id]}
                                        onFlip={() => toggleFlip(char.id)}
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Next button */}
                    <button
                        onClick={next}
                        disabled={activeSlide >= PREVIEW_CHARS.length - 3}
                        className="p-3 border border-white/10 rounded-full text-white/50 hover:text-white hover:border-white/30 disabled:opacity-20 transition-all"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>

                {/* Dots */}
                <div className="flex justify-center gap-2 mt-10">
                    {Array.from({ length: PREVIEW_CHARS.length - 2 }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveSlide(i)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${activeSlide === i ? 'bg-earendel-purple w-6' : 'bg-white/20'
                                }`}
                        />
                    ))}
                </div>

                {/* Hint text */}
                <p className="text-center text-gray-600 text-xs mt-6 animate-pulse">
                    ↑ Clique nas cartas para virar
                </p>
            </div>
        </section>
    );
};
