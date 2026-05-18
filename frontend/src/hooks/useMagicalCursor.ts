import { useEffect, useState, useCallback } from 'react';

interface Particle {
    id: number;
    x: number;
    y: number;
    opacity: number;
    size: number;
    timestamp: number;
}

export function useMagicalCursor() {
    const [particles, setParticles] = useState<Particle[]>([]);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = useCallback((e: MouseEvent) => {
        setMousePos({ x: e.clientX, y: e.clientY });

        // Add new particle
        const newParticle: Particle = {
            id: Date.now() + Math.random(),
            x: e.clientX,
            y: e.clientY,
            opacity: 0.8,
            size: Math.random() * 4 + 2, // 2-6px
            timestamp: Date.now(),
        };

        setParticles((prev) => {
            // Limit to 30 particles for performance
            const updated = [...prev, newParticle].slice(-30);

            // Remove particles older than 800ms
            return updated.filter((p) => Date.now() - p.timestamp < 800);
        });
    }, []);

    useEffect(() => {
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [handleMouseMove]);

    // Fade out particles over time
    useEffect(() => {
        const interval = setInterval(() => {
            setParticles((prev) =>
                prev
                    .map((p) => {
                        const age = Date.now() - p.timestamp;
                        const lifespan = 800;
                        const opacity = Math.max(0, 0.8 - (age / lifespan) * 0.8);
                        return { ...p, opacity };
                    })
                    .filter((p) => p.opacity > 0.05)
            );
        }, 50);

        return () => clearInterval(interval);
    }, []);

    return { particles, mousePos };
}
