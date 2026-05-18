import { useMagicalCursor } from '../../hooks/useMagicalCursor';

export function MagicalCursorTrail() {
    const { particles } = useMagicalCursor();

    return (
        <div className="fixed inset-0 pointer-events-none z-50">
            {particles.map((particle) => (
                <div
                    key={particle.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${particle.x}px`,
                        top: `${particle.y}px`,
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        opacity: particle.opacity,
                        background: `radial-gradient(circle, rgba(168, 85, 247, ${particle.opacity}) 0%, rgba(139, 92, 246, ${particle.opacity * 0.5}) 50%, transparent 100%)`,
                        transform: 'translate(-50%, -50%)',
                        boxShadow: `0 0 ${particle.size * 2}px rgba(168, 85, 247, ${particle.opacity * 0.5})`,
                        transition: 'opacity 0.1s ease-out',
                    }}
                />
            ))}
        </div>
    );
}
