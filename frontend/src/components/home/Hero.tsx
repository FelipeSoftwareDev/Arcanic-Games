
import { motion } from 'framer-motion';

export const Hero = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">

            {/* Background Video */}
            <div className="absolute inset-0 w-full h-full z-0">
                <div className="absolute inset-0 bg-black/40 z-10" /> {/* Overlay escuro */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src="/assets/movingbg.mp4" type="video/mp4" />
                </video>
            </div>

            {/* Hero Content */}
            <div className="relative z-20 text-center px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="mb-8"
                >
                    <img
                        src="/assets/earendel.png"
                        alt="Earendel Logo"
                        className="w-[600px] h-auto mx-auto drop-shadow-[0_0_35px_rgba(75,29,150,0.6)]"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    <button className="
            group relative px-8 py-4 bg-transparent border border-white/30 
            text-white font-bold tracking-[0.2em] text-lg uppercase
            hover:bg-white/10 transition-all duration-300
            overflow-hidden
          ">
                        <span className="relative z-10">Jogue Agora</span>
                        <div className="absolute inset-0 h-full w-full bg-earendel-purple/80 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left -z-0" />
                    </button>
                </motion.div>
            </div>

            {/* Decorative Bottom Fade */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-earendel-dark to-transparent z-10" />
        </section>
    );
};
