

export const Footer = () => {
    return (
        <footer className="bg-black py-12 border-t border-white/10 text-gray-400 text-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">

                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <img src="/assets/logo_e.png" alt="Earendel" className="h-8 w-auto mb-4 filter grayscale hover:grayscale-0 transition-all" />
                        <p className="max-w-xs">
                            O jogo de cartas estratégico onde cada decisão molda o destino de Earendel.
                        </p>
                    </div>

                    {/* Links 1 */}
                    <div>
                        <h4 className="text-white font-bold uppercase tracking-wider mb-4">Jogo</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white transition-colors">Baixar Jogo</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Classes</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Patch Notes</a></li>
                        </ul>
                    </div>

                    {/* Links 2 */}
                    <div>
                        <h4 className="text-white font-bold uppercase tracking-wider mb-4">Comunidade</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white transition-colors">Discord</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Reddit</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Fórum</a></li>
                        </ul>
                    </div>

                    {/* Links 3 */}
                    <div>
                        <h4 className="text-white font-bold uppercase tracking-wider mb-4">Suporte</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white transition-colors">Status do Servidor</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Enviar Ticket</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p>&copy; 2026 Arcanic Games. Todos os direitos reservados.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        {/* Social Icons Placeholder */}
                        <div className="w-6 h-6 bg-white/10 rounded-full hover:bg-white/20 cursor-pointer" />
                        <div className="w-6 h-6 bg-white/10 rounded-full hover:bg-white/20 cursor-pointer" />
                        <div className="w-6 h-6 bg-white/10 rounded-full hover:bg-white/20 cursor-pointer" />
                    </div>
                </div>
            </div>
        </footer>
    );
};
