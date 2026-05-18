import { ClassCard } from './ClassCard';

const classes = [
    {
        name: 'Guardião',
        description:
            'Guardiões são baseados em vida e defesa. Unidades robustas projetadas para absorver dano, proteger aliados e controlarem o posicionamento inimigo.',
        icon: '/classes/guardian.png',
        colorScheme: 'guardian' as const,
    },
    {
        name: 'Ravager',
        description:
            'Ravagers são combatentes de médio alcance e corpo-a-corpo que equilibram ofensiva e risco, causando dano explosivo em pouco tempo.',
        icon: '/classes/ravage.png',
        colorScheme: 'ravager' as const,
    },
    {
        name: 'Místico',
        description:
            'Místicos são o coração estratégico do time. Não focam em causar dano, mas em manter o time vivo e anular as vantagens do oponente.',
        icon: '/classes/mystic.png',
        colorScheme: 'mystic' as const,
    },
];

export function ClassesSection() {
    return (
        <section id="classes" className="py-24 px-6 min-h-screen bg-gradient-radial from-purple-950/40 to-black">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-black uppercase tracking-[4px] text-white mb-6"
                        style={{ textShadow: '0 0 20px rgba(168, 85, 247, 0.6)' }}>
                        Classes de Combate
                    </h2>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        Escolha sua classe e domine as artes do combate em Earendel. Cada classe oferece
                        habilidades únicas e estilos de jogo distintos para você explorar.
                    </p>
                </div>

                {/* Class Cards Grid */}
                <div className="flex flex-wrap justify-center gap-8">
                    {classes.map((classData) => (
                        <ClassCard key={classData.name} {...classData} />
                    ))}
                </div>
            </div>
        </section>
    );
}
