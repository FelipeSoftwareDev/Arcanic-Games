import type { Faction } from '../data/characters';

export const getFactionColors = (faction: Faction) => {
    switch (faction) {
        case 'Abismo':
            return {
                text: 'text-faction-abismo',
                bg: 'bg-bg-abismo',
                border: 'border-faction-abismo',
                glow: 'hover:shadow-glow-abismo',
                gradient: 'from-orange-900 to-red-900'
            };
        case 'Aethelgard':
            return {
                text: 'text-faction-aethelgard',
                bg: 'bg-bg-aethelgard',
                border: 'border-faction-aethelgard',
                glow: 'hover:shadow-glow-aethelgard',
                gradient: 'from-cyan-900 to-blue-900'
            };
        case 'Elysium':
            return {
                text: 'text-faction-elysium',
                bg: 'bg-bg-elysium',
                border: 'border-faction-elysium',
                glow: 'hover:shadow-glow-elysium',
                gradient: 'from-yellow-900 to-amber-900'
            };
        case 'Lumaine':
            return {
                text: 'text-faction-lumaine',
                bg: 'bg-bg-lumaine',
                border: 'border-faction-lumaine',
                glow: 'hover:shadow-glow-lumaine',
                gradient: 'from-gray-800 to-gray-900'
            };
        case 'Necropolis':
            return {
                text: 'text-faction-necropolis',
                bg: 'bg-bg-necropolis',
                border: 'border-faction-necropolis',
                glow: 'hover:shadow-glow-necropolis',
                gradient: 'from-purple-900 to-indigo-900'
            };
        default:
            return {
                text: 'text-white',
                bg: 'bg-gray-900',
                border: 'border-gray-500',
                glow: 'hover:shadow-lg',
                gradient: 'from-gray-800 to-black'
            };
    }
};
