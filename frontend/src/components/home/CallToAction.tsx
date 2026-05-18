
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ChevronRight } from 'lucide-react';

export const CallToAction = () => {
    return (
        <section className="relative py-36 overflow-hidden bg-black">
            {/* Background gradient glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(74,29,150,0.35),transparent)] pointer-events-none" />

            {/* Animated orbs */}
            <motion.div
                className="absolute top-1/2 left-1/4 w-64 h-64 bg-violet-700/20 rounded-full blur-3xl pointer-events-none"
                animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="absolute top-1/2 right-1/4 w-64 h-64 bg-purple-900/20 rounded-full blur-3xl pointer-events-none"
                animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            />

            {/* Decorative top / bottom lines */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-earendel-purple/60 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-earendel-purple/60 to-transparent" />

            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    {/* Eyebrow */}
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-px w-16 bg-earendel-purple/60" />
                        <Sparkles size={18} className="text-earendel-purple" />
                        <div className="h-px w-16 bg-earendel-purple/60" />
                    </div>

                    <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight"
                        style={{ textShadow: '0 0 40px rgba(139,92,246,0.5)' }}
                    >
                        Comece Sua
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-300">
                            Jornada
                        </span>
                    </h2>

                    <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
                        Junte-se a milhares de jogadores, construa seu deck e lute pelo controle de Arkhon. O mundo de Earendel espera por você.
                    </p>

                    {/* CTA buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            className="relative px-10 py-4 bg-earendel-purple hover:bg-violet-600 text-white font-bold tracking-[0.15em] uppercase text-sm transition-colors shadow-[0_0_30px_rgba(74,29,150,0.6)] overflow-hidden group"
                        >
                            <span className="relative z-10">Jogue Grátis</span>
                            <div className="absolute inset-0 bg-white/10 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                        </motion.button>

                        <Link to="/lore">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.97 }}
                                className="flex items-center gap-2 px-10 py-4 border border-white/20 hover:border-white/50 text-white font-bold tracking-[0.15em] uppercase text-sm transition-all hover:bg-white/5 group"
                            >
                                Explorar o Universo
                                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
