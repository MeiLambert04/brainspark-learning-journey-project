import type { Category } from "./types";

export const CATEGORIES: Category[] = [
  {
    slug: "school", icon: "BookOpen", status: "live",
    title: { en: "School", es: "Escuela" }, line: { en: "Learn and practice.", es: "Aprende y practica." },
    description: { en: "Math, science, English and more — lessons that grow with your grade.", es: "Matemáticas, ciencias, inglés y más — lecciones que crecen contigo." },
    tone: { bg: "bg-cat-1", text: "text-cat-1", soft: "bg-cat-1/12" }, moduleIds: [],
    upcoming: [{ en: "Math & logic puzzles", es: "Retos de matemáticas y lógica" }, { en: "Reading & writing labs", es: "Laboratorios de lectura y escritura" }, { en: "Science experiments", es: "Experimentos de ciencias" }],
  },
  {
    slug: "early-reading", icon: "BookOpen", status: "live",
    title: { en: "Early Reading", es: "Primeras lecturas" },
    line: { en: "Reading lessons for ages 4–7.", es: "Lecciones de lectura para edades de 4 a 7 años." },
    description: { en: "Start with letter sounds, build words, read short sentences, and try a little story. Choose a lesson that feels right for you.", es: "Empieza con los sonidos de las letras, forma palabras, lee oraciones cortas y prueba un cuento. Elige una lección adecuada para ti." },
    tone: { bg: "bg-cat-1", text: "text-cat-1", soft: "bg-cat-1/12" },
    moduleIds: ["reading-first-sounds", "reading-blend-words", "reading-first-sentences", "reading-little-story"],
    upcoming: [],
  },
  {
    slug: "hands-on-projects", icon: "Leaf", status: "live",
    title: { en: "Hands-on Projects", es: "Proyectos prácticos" },
    line: { en: "Make, test, and explore away from the screen.", es: "Construye, prueba y explora lejos de la pantalla." },
    description: { en: "Pick a project, gather your materials, then test your ideas with real objects. Record what you notice on paper.", es: "Elige un proyecto, reúne los materiales y pon a prueba tus ideas con objetos reales. Anota lo que observes en papel." },
    tone: { bg: "bg-cat-4", text: "text-cat-4", soft: "bg-cat-4/12" },
    moduleIds: [],
    upcoming: [],
  },
  {
    slug: "game-center", icon: "Gamepad2", status: "live",
    title: { en: "Game Center", es: "Centro de Juegos" }, line: { en: "Play to learn.", es: "Juega para aprender." },
    description: { en: "Learning games with goals, not endless scrolling.", es: "Juegos con propósito, no para pasar el rato." },
    tone: { bg: "bg-cat-2", text: "text-cat-2", soft: "bg-cat-2/12" }, moduleIds: ["money-basics", "game-logic-maze", "game-word-builder", "game-fact-detective", "game-ocean-quest"],
    upcoming: [{ en: "Memory match", es: "Laberinto lógico" }, { en: "Speed math race", es: "Carrera de matemáticas" }],
  },
  {
    slug: "future-world", icon: "Telescope", status: "live",
    title: { en: "Future World", es: "Mundo Futuro" }, line: { en: "Explore careers.", es: "Explora carreras." },
    description: { en: "Meet jobs of today and tomorrow, from coders to marine biologists.", es: "Conoce trabajos de hoy y mañana, de programadores a biólogos marinos." },
    tone: { bg: "bg-cat-3", text: "text-cat-3", soft: "bg-cat-3/12" }, moduleIds: ["future-careers", "future-ai-1", "future-ai-2"],
    upcoming: [{ en: "Career cards", es: "Tarjetas de carreras" }, { en: "How AI works", es: "Cómo funciona la IA" }],
  },
  {
    slug: "nature-lab", icon: "Leaf", status: "live",
    title: { en: "Nature Lab", es: "Laboratorio Natural" }, line: { en: "Explore nature.", es: "Explora la naturaleza." },
    description: { en: "Plants, animals, weather and the planet we share.", es: "Plantas, animales, clima y el planeta que compartimos." },
    tone: { bg: "bg-cat-4", text: "text-cat-4", soft: "bg-cat-4/12" }, moduleIds: ["nature-biology-1", "nature-biology-2", "nature-biology-3", "nature-marine-1", "nature-marine-2", "nature-marine-3", "nature-science-weather", "nature-science-space"],
    upcoming: [{ en: "Life cycles", es: "Ciclos de vida" }, { en: "Backyard field journal", es: "Diario de campo" }],
  },
  {
    slug: "creative-studio", icon: "Palette", status: "live",
    title: { en: "Creative Studio", es: "Estudio Creativo" }, line: { en: "Make something.", es: "Crea algo." },
    description: { en: "Drawing, music, stories and design projects.", es: "Dibujo, música, historias y diseño." },
    tone: { bg: "bg-cat-5", text: "text-cat-5", soft: "bg-cat-5/12" }, moduleIds: ["studio-art", "studio-stories", "studio-design", "studio-ai-art"],
    upcoming: [{ en: "Drawing canvas", es: "Lienzo de dibujo" }, { en: "Beat lab", es: "Laboratorio de ritmos" }],
  },
  {
    slug: "innovation-lab", icon: "Cog", status: "live",
    title: { en: "Innovation Lab", es: "Laboratorio de Innovación" }, line: { en: "Invent and build.", es: "Inventa y construye." },
    description: { en: "Coding, robots, AI and entrepreneurship challenges.", es: "Programación, robots, IA y emprendimiento." },
    tone: { bg: "bg-cat-6", text: "text-cat-6", soft: "bg-cat-6/12" }, moduleIds: ["innovation-coding", "innovation-inventor", "innovation-ai-build"],
    upcoming: [{ en: "Block coding", es: "Programación por bloques" }, { en: "Pitch your idea", es: "Presenta tu idea" }],
  },
  {
    slug: "money-bitcoin", icon: "Coins", status: "live",
    title: { en: "Money & Bitcoin", es: "Dinero y Bitcoin" }, line: { en: "Understand money.", es: "Entiende el dinero." },
    description: { en: "Needs, wants, saving and how money works — with pretend coins only.", es: "Necesidades, deseos, ahorro y cómo funciona el dinero — solo con monedas de juego." },
    tone: { bg: "bg-cat-7", text: "text-cat-7", soft: "bg-cat-7/15" }, moduleIds: ["money-basics"],
    upcoming: [{ en: "What is Bitcoin? (no real wallets)", es: "¿Qué es Bitcoin? (sin billeteras reales)" }, { en: "Saving goals", es: "Metas de ahorro" }],
  },
  {
    slug: "life-simulator", icon: "Route", status: "live",
    title: { en: "Life Simulator", es: "Simulador de Vida" }, line: { en: "Practice decisions.", es: "Practica decisiones." },
    description: { en: "Try real-life choices safely and see what happens.", es: "Prueba decisiones de la vida real de forma segura." },
    tone: { bg: "bg-cat-8", text: "text-cat-8", soft: "bg-cat-8/12" }, moduleIds: ["life-first-job"],
    upcoming: [{ en: "My first job", es: "Mi primer trabajo" }, { en: "Plan a trip", es: "Planea un viaje" }],
  },
  {
    slug: "project-gallery", icon: "Images", status: "soon",
    title: { en: "Project Gallery", es: "Galería de Proyectos" }, line: { en: "Share creations.", es: "Comparte creaciones." },
    description: { en: "A safe, moderated space to show what you made.", es: "Un espacio seguro y moderado para mostrar lo que creaste." },
    tone: { bg: "bg-cat-9", text: "text-cat-9", soft: "bg-cat-9/12" }, moduleIds: [],
    upcoming: [{ en: "Class showcases", es: "Exhibiciones de clase" }],
  },
];

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
