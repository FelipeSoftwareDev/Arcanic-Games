import { useState } from 'react';
import { Search, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const NAV_ITEMS = [
        { label: 'O JOGO', path: '/' },
        { label: 'PERSONAGENS', path: '/characters' },
        { label: 'CLASSES', path: '/characters#classes' },
        { label: 'UNIVERSO', path: '/lore' },
        { label: 'SUPORTE', path: '#' },
    ];

    return (
        <header className="fixed w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <div className="flex-shrink-0 cursor-pointer">
                        <Link to="/">
                            <img
                                src="/assets/logo_e.png"
                                alt="Earendel"
                                className="h-12 w-auto hover:drop-shadow-glow-purple transition-all duration-300"
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        {NAV_ITEMS.map((item) => (
                            <Link
                                key={item.label}
                                to={item.path}
                                className="text-gray-300 hover:text-white hover:text-shadow-glow text-sm font-semibold tracking-widest transition-colors duration-200"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Right Section (Search, Login, CTA) */}
                    <div className="hidden md:flex items-center space-x-6">
                        <button className="text-gray-400 hover:text-white transition-colors">
                            <Search size={20} />
                        </button>
                        <button className="text-gray-400 hover:text-white transition-colors">
                            <User size={20} />
                        </button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-earendel-purple hover:bg-violet-700 text-white px-6 py-2 rounded-sm font-bold tracking-wider shadow-lg shadow-purple-900/50"
                        >
                            JOGUE AGORA
                        </motion.button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-white hover:text-violet-400"
                        >
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/10"
                    >
                        <div className="px-4 pt-2 pb-8 space-y-4 flex flex-col items-center">
                            {NAV_ITEMS.map((item) => (
                                <Link
                                    key={item.label}
                                    to={item.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-gray-300 hover:text-white text-lg font-medium tracking-wider py-2"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <div className="flex space-x-8 mt-4">
                                <Search size={24} className="text-gray-400" />
                                <User size={24} className="text-gray-400" />
                            </div>
                            <button className="w-full mt-4 bg-earendel-purple py-3 text-white font-bold rounded-sm">
                                JOGUE AGORA
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};
