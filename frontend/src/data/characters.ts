export type Faction = 'Abismo' | 'Aethelgard' | 'Elysium' | 'Lumaine' | 'Necropolis';
export type CharacterClass = 'Guardião' | 'Ravager' | 'Místico';

export interface CharacterData {
    id: number;
    name: string;
    title: string;
    faction: Faction;
    characterClass: CharacterClass;
    description: string;
    loreSnippet: string;
    imageUrl: string;
    role: 'Lendário' | 'Épico' | 'Raro';
    stats: {
        attack: number;
        health: number;
        difficulty: 'Baixa' | 'Média' | 'Alta';
    };
}

export const CHARACTERS: CharacterData[] = [
    // ─── ABISMO ───────────────────────────────────────────────
    {
        id: 1,
        name: "Morgath",
        title: "O Senhor da Forja Negra",
        faction: "Abismo",
        characterClass: "Ravager",
        description: "Um ferreiro corrompido que usa almas como combustível para suas criações.",
        loreSnippet: "Nas profundezas do Abismo, onde o fogo nunca se apaga, Morgath bate seu martelo. Cada golpe ecoa como um trovão, forjando armas não de metal, mas de puro sofrimento.",
        imageUrl: "/assets/personagens/splash_abismo.png",
        role: "Lendário",
        stats: { attack: 8, health: 7, difficulty: "Alta" }
    },
    {
        id: 2,
        name: "Vrethis",
        title: "A Chama Consumidora",
        faction: "Abismo",
        characterClass: "Ravager",
        description: "Um demônio de chama pura que queima tudo em seu caminho.",
        loreSnippet: "Vrethis não conhece piedade, apenas o calor eterno do Abismo que corre em suas veias de lava.",
        imageUrl: "/assets/personagens/splash_abismo.png",
        role: "Épico",
        stats: { attack: 9, health: 5, difficulty: "Média" }
    },
    {
        id: 3,
        name: "Shaelen",
        title: "A Voz das Sombras",
        faction: "Abismo",
        characterClass: "Místico",
        description: "Uma feiticeira que canaliza a escuridão do Abismo para corromper mentes.",
        loreSnippet: "As palavras de Shaelen são veneno doce. Uma vez que ela fala, a vítima acredita que as trevas são sua única casa.",
        imageUrl: "/assets/personagens/splash_abismo.png",
        role: "Raro",
        stats: { attack: 6, health: 6, difficulty: "Alta" }
    },

    // ─── AETHELGARD ───────────────────────────────────────────
    {
        id: 10,
        name: "Lyrena",
        title: "Aurora do Norte",
        faction: "Aethelgard",
        characterClass: "Guardião",
        description: "A guardiã das terras gélidas, cuja magia congela até o tempo.",
        loreSnippet: "Dizem que Lyrena nunca sente frio. Ela é o próprio inverno. Quando Aethelgard é ameaçada, ela não traz fúria, mas sim um silêncio absoluto e congelante.",
        imageUrl: "/assets/personagens/splash_aethelgard.png",
        role: "Lendário",
        stats: { attack: 5, health: 9, difficulty: "Média" }
    },
    {
        id: 11,
        name: "Boreas",
        title: "O Arqueiro Glacial",
        faction: "Aethelgard",
        characterClass: "Ravager",
        description: "Suas flechas de gelo atravessam armaduras e congelam o sangue dos inimigos.",
        loreSnippet: "Criado nas tempestades do norte, Boreas aprendeu que a precisão é mais letal que a força bruta.",
        imageUrl: "/assets/personagens/splash_aethelgard.png",
        role: "Épico",
        stats: { attack: 7, health: 6, difficulty: "Baixa" }
    },
    {
        id: 12,
        name: "Thyra",
        title: "A Curandeira das Névoas",
        faction: "Aethelgard",
        characterClass: "Místico",
        description: "Uma xamã que cursa seus aliados através das névoas místicas do norte.",
        loreSnippet: "Thyra ouve os espíritos do gelo. Eles a guiam através das tempestades, e ela os guia de volta à vida.",
        imageUrl: "/assets/personagens/splash_aethelgard.png",
        role: "Raro",
        stats: { attack: 3, health: 8, difficulty: "Média" }
    },

    // ─── ELYSIUM ──────────────────────────────────────────────
    {
        id: 20,
        name: "Thaladir",
        title: "Vento Solar",
        faction: "Elysium",
        characterClass: "Ravager",
        description: "O mensageiro da luz que purifica o campo de batalha.",
        loreSnippet: "Mais rápido que a própria sombra, Thaladir cavalga os raios de sol. Sua justiça é cega, mas sua mira é perfeita.",
        imageUrl: "/assets/personagens/splash_elysium.png",
        role: "Lendário",
        stats: { attack: 6, health: 6, difficulty: "Baixa" }
    },
    {
        id: 21,
        name: "Solara",
        title: "Sacerdotisa do Éter",
        faction: "Elysium",
        characterClass: "Místico",
        description: "Canaliza as energias celestiais de Elysium para abençoar e destruir à vontade.",
        loreSnippet: "Nos altares dourados do Éter, Solara aprendeu que o sol não apenas ilumina — ele incendeia.",
        imageUrl: "/assets/personagens/splash_elysium.png",
        role: "Épico",
        stats: { attack: 7, health: 5, difficulty: "Alta" }
    },
    {
        id: 22,
        name: "Auran",
        title: "O Paladino Dourado",
        faction: "Elysium",
        characterClass: "Guardião",
        description: "Imbuído com a força de mil sóis, Auran protege os fracos com escudo celestial.",
        loreSnippet: "Auran foi escolhido pelos próprios céus de Elysium. Ninguém passa por ele sem ter sua alma pesada.",
        imageUrl: "/assets/personagens/splash_elysium.png",
        role: "Raro",
        stats: { attack: 4, health: 10, difficulty: "Baixa" }
    },

    // ─── LUMAINE ──────────────────────────────────────────────
    {
        id: 30,
        name: "Kael",
        title: "O Escudo de Lumaine",
        faction: "Lumaine",
        characterClass: "Guardião",
        description: "Defensor incansável, um baluarte contra as trevas.",
        loreSnippet: "Kael não luta por glória, mas por dever. Enquanto ele estiver de pé, Lumaine jamais cairá. Sua armadura brilha com a esperança de mil sóis.",
        imageUrl: "/assets/personagens/splash_lumaine.png",
        role: "Lendário",
        stats: { attack: 4, health: 10, difficulty: "Baixa" }
    },
    {
        id: 31,
        name: "Ravine",
        title: "A Lâmina Susurrada",
        faction: "Lumaine",
        characterClass: "Ravager",
        description: "Uma assassina silenciosa treinada nas escolas secretas de Lumaine.",
        loreSnippet: "Ravine nunca mata duas vezes do mesmo jeito. É uma questão de princípios.",
        imageUrl: "/assets/personagens/splash_lumaine.png",
        role: "Épico",
        stats: { attack: 8, health: 5, difficulty: "Alta" }
    },
    {
        id: 32,
        name: "Edren",
        title: "O Bibliotecário Arcano",
        faction: "Lumaine",
        characterClass: "Místico",
        description: "Um erudito que domina ferreitiços perdidos através do estudo de livros proibidos.",
        loreSnippet: "Edren leu os manuscritos que outros queimaram por medo. O conhecimento nunca o assusta — apenas a ignorância.",
        imageUrl: "/assets/personagens/splash_lumaine.png",
        role: "Raro",
        stats: { attack: 5, health: 7, difficulty: "Média" }
    },

    // ─── NECROPOLIS ───────────────────────────────────────────
    {
        id: 40,
        name: "Malakor",
        title: "A Sombra de Arkhon",
        faction: "Necropolis",
        characterClass: "Místico",
        description: "Um necromante que vê a morte apenas como um novo começo.",
        loreSnippet: "Para Malakor, o cemitério é um exército esperando para ser acordado. Ele não teme o fim, pois ele controla o que vem depois.",
        imageUrl: "/assets/personagens/splash_necropolis.png",
        role: "Lendário",
        stats: { attack: 7, health: 6, difficulty: "Média" }
    },
    {
        id: 41,
        name: "Ossyris",
        title: "O Colhedor Eterno",
        faction: "Necropolis",
        characterClass: "Ravager",
        description: "Um guerreiro morto-vivo que ceifa vidas para alimentar a Necropolis.",
        loreSnippet: "Ossyris foi o primeiro a morrer pela Necropolis. Mas nunca foi o último a matar por ela.",
        imageUrl: "/assets/personagens/splash_necropolis.png",
        role: "Épico",
        stats: { attack: 8, health: 7, difficulty: "Alta" }
    },
    {
        id: 42,
        name: "Veridah",
        title: "A Guardiã dos Túmulos",
        faction: "Necropolis",
        characterClass: "Guardião",
        description: "Uma espectro que protege os mortos de qualquer profanação dos vivos.",
        loreSnippet: "Ninguém entra na Necropolis sem permissão de Veridah. E ela raramente concede.",
        imageUrl: "/assets/personagens/splash_necropolis.png",
        role: "Raro",
        stats: { attack: 5, health: 9, difficulty: "Baixa" }
    },
];

export const FEATURED_CHARACTERS = CHARACTERS.filter(c => c.role === 'Lendário').slice(0, 3);
