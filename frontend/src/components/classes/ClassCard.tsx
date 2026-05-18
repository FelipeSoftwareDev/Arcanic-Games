import { motion } from 'framer-motion';

interface ClassCardProps {
    name: string;
    description: string;
    icon: string;
    colorScheme: 'guardian' | 'ravager' | 'mystic';
}

const colorConfig = {
    guardian: {
        glow: 'rgba(79, 172, 254, 0.3)',
        border: 'rgba(79, 172, 254, 0.5)',
        text: '#4facfe',
        shadow: '0 10px 40px rgba(79, 172, 254, 0.3)',
    },
    ravager: {
        glow: 'rgba(255, 94, 87, 0.3)',
        border: 'rgba(255, 94, 87, 0.5)',
        text: '#ff5e57',
        shadow: '0 10px 40px rgba(255, 94, 87, 0.3)',
    },
    mystic: {
        glow: 'rgba(255, 211, 42, 0.3)',
        border: 'rgba(255, 211, 42, 0.5)',
        text: '#ffd32a',
        shadow: '0 10px 40px rgba(255, 211, 42, 0.3)',
    },
};

export function ClassCard({ name, description, icon, colorScheme }: ClassCardProps) {
    const colors = colorConfig[colorScheme];

    return (
        <motion.div
            className="relative flex flex-col items-center justify-start rounded-xl overflow-hidden w-[350px] min-h-[450px] border border-purple-900/20 bg-gradient-to-b from-purple-950/60 to-purple-950/90 backdrop-blur-sm p-8 cursor-default"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{
                y: -8,
                borderColor: colors.border,
                boxShadow: colors.shadow,
                transition: { duration: 0.3 },
            }}
        >
            {/* Icon */}
            <motion.img
                src={icon}
                alt={`${name} icon`}
                className="w-20 h-20 object-contain mb-6"
                style={{ filter: 'drop-shadow(0 0 10px rgba(0, 0, 0, 0.5))' }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
            />

            {/* Class Name */}
            <div className="w-full text-center mb-4">
                <h3
                    className="text-2xl font-bold uppercase tracking-wide mb-2"
                    style={{
                        color: colors.text,
                        textShadow: `0 0 10px ${colors.glow}`,
                    }}
                >
                    {name}
                </h3>
            </div>

            {/* Description */}
            <p className="text-base leading-relaxed text-gray-300 text-center">
                {description}
            </p>
        </motion.div>
    );
}
