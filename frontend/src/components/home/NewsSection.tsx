
import { motion } from 'framer-motion';

const NEWS_ITEMS = [
    {
        id: 1,
        category: 'JOGO',
        title: 'Notas de Atualização 1.0',
        image: '/assets/news/noticia-1.jpg',
        date: '07 JAN 2026'
    },
    {
        id: 2,
        category: 'UNIVERSO',
        title: 'A Lenda de Morgath',
        image: '/assets/news/noticia-2.png',
        date: '05 JAN 2026'
    },
    {
        id: 3,
        category: 'ESPORTS',
        title: 'Campeonato Mundial',
        image: '/assets/news/noticia-3.png',
        date: '01 JAN 2026'
    }
];

export const NewsSection = () => {
    return (
        <section className="bg-earendel-dark py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Header */}
                <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-4">
                    <h2 className="text-4xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                        ÚLTIMAS NOTÍCIAS
                    </h2>
                    <a href="#" className="hidden md:block text-earendel-purple hover:text-white transition-colors text-sm font-bold tracking-widest uppercase">
                        Ver todas
                    </a>
                </div>

                {/* News Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {NEWS_ITEMS.map((item, index) => (
                        <motion.article
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative overflow-hidden aspect-video rounded-sm mb-4">
                                <div className="absolute inset-0 bg-earendel-purple/0 group-hover:bg-earendel-purple/20 transition-colors duration-300 z-10" />
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center space-x-4">
                                    <span className="text-earendel-purple font-bold text-xs tracking-widest uppercase">
                                        {item.category}
                                    </span>
                                    <span className="text-gray-500 text-xs">
                                        {item.date}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-200 group-hover:text-white transition-colors">
                                    {item.title}
                                </h3>
                            </div>
                        </motion.article>
                    ))}
                </div>

            </div>
        </section>
    );
};
