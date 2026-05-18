
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

export const Lore = () => {
    return (
        <div className="min-h-screen bg-earendel-dark flex flex-col font-sans">
            <Header />

            <main className="flex-grow pt-32 pb-24">

                {/* Hero Section of Lore */}
                <div className="relative h-[40vh] mb-16 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-[url('/assets/mapa_earendel.png')] bg-cover bg-center opacity-30 blur-sm" />
                    <div className="relative z-10 text-center px-4">
                        <span className="text-earendel-purple font-bold tracking-[0.3em] uppercase mb-4 block">O Universo de</span>
                        <h1 className="text-6xl md:text-8xl font-serif text-white mb-6 drop-shadow-2xl">Arkhon</h1>
                        <p className="text-gray-300 max-w-xl mx-auto italic border-t border-white/20 pt-6">
                            "Onde a magia da luz colide com as sombras do abismo, e heróis nascem do caos."
                        </p>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-earendel-dark to-transparent" />
                </div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Navigation / Index */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                        {['A Criação', 'As Facções', 'A Guerra Eterna', 'Geografia'].map((item) => (
                            <button key={item} className="p-4 border border-white/10 hover:border-earendel-purple hover:bg-white/5 transition-all text-left group">
                                <span className="block text-gray-500 text-xs font-bold uppercase tracking-widest mb-1 group-hover:text-earendel-purple">Capítulo</span>
                                <span className="text-white font-serif text-lg">{item}</span>
                            </button>
                        ))}
                    </div>

                    {/* Content Area (Placeholder for now) */}
                    <article className="prose prose-invert prose-lg max-w-none">
                        <h2 className="text-3xl font-bold text-earendel-gold mb-6">A Era da Ruptura</h2>
                        <div className="space-y-6 text-gray-300 leading-relaxed font-serif text-xl">
                            <p>
                                No início, havia apenas o Silêncio. Então, veio a <strong>Centelha Primordial</strong>, dividindo o vazio em luz e sombra.
                                Dessa divisão, nasceram os primeiros guardiões de Arkhon.
                            </p>
                            <p>
                                Mas a harmonia não durou. <strong>Morgath</strong>, invejoso do brilho de Elysium, buscou forjar seu próprio sol nas profundezas.
                                Sua ambição fraturou o mundo, criando o Abismo e desencadeando uma guerra que dura milênios.
                            </p>
                            <div className="my-12 border-l-4 border-earendel-purple pl-8 py-2 italic text-2xl text-white/80">
                                "Não há paz sem sacrifício. Não há luz sem sombra para defini-la."
                                <footer className="text-sm mt-4 text-gray-500">— Inscrição nas Ruínas de Aethelgard</footer>
                            </div>
                            <p>
                                Hoje, cinco grandes potências disputam o controle da magia remanescente (Arcana).
                                Das torres brilhantes de <strong>Lumaine</strong> às necrópoles sombrias, cada facção acredita ser a única capaz de restaurar - ou dominar - o mundo.
                            </p>
                        </div>
                    </article>

                    {/* Map Section */}
                    <section className="mt-32">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-white uppercase tracking-wide mb-4"
                                style={{ textShadow: '0 0 20px rgba(168, 85, 247, 0.6)' }}>
                                O Mundo de Earendel
                            </h2>
                            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                                Explore as vastas terras de Earendel, desde as florestas místicas do norte até os desertos áridos do sul.
                            </p>
                        </div>

                        <div className="relative max-w-5xl mx-auto border-2 border-purple-800/30 rounded-lg overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] group">
                            <img
                                src="/mapa_earendel.png"
                                alt="Mapa de Earendel"
                                className="w-full h-auto transition-transform duration-1000 group-hover:scale-105"
                            />
                        </div>
                    </section>

                </div>
            </main>

            <Footer />
        </div>
    );
};
