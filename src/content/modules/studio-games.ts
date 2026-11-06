import type { LearningModule } from "../types";
import type { Unit } from "../curriculum/core";
import { l } from "../curriculum/core";
import { S } from "../curriculum/subjects/helper";
import { EXTRA_ELEMENTARY, EXTRA_MIDDLE } from "../curriculum/subjects/extras";

/** Turns one topic into a full journey (lesson → practice → quiz → game → reflect). */
export function journey(id: string, category: string, title: string, unit: Unit, n = 3): LearningModule {
  const [en, es] = title.split("|").map((x) => x.trim());
  const qs = unit.make(n);
  const ch = (i: number, k: string) => ({ id: `${id}-${k}${i}`, prompt: qs[i]!.prompt, options: qs[i]!.options, answer: qs[i]!.answer, hint: qs[i]!.explain, explain: qs[i]!.explain });
  return {
    id, category, bands: ["sprout", "explorer", "navigator", "pro"],
    title: l(en!, es!), summary: unit.idea, skills: [unit.skill],
    lesson: [{ emoji: unit.emoji, title: unit.skill, body: unit.idea }, { emoji: "🔎", title: l("Example", "Ejemplo"), body: unit.example(n) }],
    practice: [ch(0, "p"), ch(1, "p")],
    quiz: [ch(2, "q"), ch(3, "q"), ch(4, "q")],
    game: { type: "challenge", intro: l("Beat every round of the challenge!", "¡Supera cada ronda del reto!"), questions: qs.map((_, i) => ch(i, "g")).reverse() },
    reflection: [l("What did you make or discover today?", "¿Qué creaste o descubriste hoy?"), l("What would you try next time?", "¿Qué probarías la próxima vez?")],
  };
}

const find = (list: Unit[], word: string) => list.find((u) => u.skill.en.includes(word)) ?? list[0]!;

const logic = S("🧩", "Logic maze | Laberinto lógico", "Follow clues one step at a time. Rule out what can't be true. | Sigue las pistas paso a paso. Descarta lo imposible.", "If the cat is not red and not blue, and only red, blue and green exist, the cat is green. | Si el gato no es rojo ni azul y solo hay rojo, azul y verde, es verde.", [
  ["2, 4, 8, 16, … next? | 2, 4, 8, 16, … ¿siguiente?", "32 | 32", "24 | 24", "18 | 18", "Each number doubles. | Cada número se duplica."],
  ["All cats are animals. Tom is a cat. So Tom is… | Todos los gatos son animales. Tom es gato. Entonces Tom es…", "An animal | Un animal", "A dog | Un perro", "A plant | Una planta", "Follow the rule. | Sigue la regla."],
  ["Which doesn't belong: apple, banana, carrot, grape? | ¿Cuál no pertenece: manzana, banana, zanahoria, uva?", "Carrot | Zanahoria", "Apple | Manzana", "Grape | Uva", "Carrot is a vegetable. | La zanahoria es verdura."],
  ["A, C, E, G, … next? | A, C, E, G, … ¿siguiente?", "I | I", "H | H", "J | J", "Skip one letter each time. | Salta una letra."],
  ["Ana is taller than Ben. Ben is taller than Cy. Who is shortest? | Ana es más alta que Ben, Ben más que Cy. ¿Quién es más bajo?", "Cy | Cy", "Ana | Ana", "Ben | Ben", "Order them. | Ordénalos."],
]);
const words = S("🔤", "Word builder | Constructor de palabras", "Words are built from roots, prefixes and suffixes. | Las palabras se forman con raíces, prefijos y sufijos.", "un + happy = unhappy (not happy). | in + feliz = infeliz.", [
  ["'Re' + 'play' means… | 'Re' + 'play' significa…", "Play again | Jugar otra vez", "Never play | Nunca jugar", "Play badly | Jugar mal", "Re = again. | Re = otra vez."],
  ["Opposite of 'hot' | Lo contrario de 'caliente'", "Cold | Frío", "Warm | Tibio", "Fire | Fuego", "Antonyms are opposites. | Antónimos son opuestos."],
  ["Which is spelled right? | ¿Cuál está bien escrita?", "Because | Because", "Becuase | Becuase", "Becaus | Becaus", "B-e-c-a-u-s-e."],
  ["'Joyful' means… | 'Joyful' significa…", "Full of joy | Lleno de alegría", "Without joy | Sin alegría", "Joy later | Alegría después", "-ful = full of. | -ful = lleno de."],
  ["A word that means 'big' | Una palabra que significa 'grande'", "Huge | Enorme", "Tiny | Diminuto", "Slow | Lento", "Synonyms mean the same. | Sinónimos significan lo mismo."],
]);
const detective = S("🕵️", "Fact or fake detective | Detective: ¿verdad o falso?", "Check the source, look for evidence, and be careful with 'too good to be true'. | Revisa la fuente, busca evidencia y cuidado con lo 'demasiado bueno'.", "'Double your coins overnight!' is a red flag. | '¡Duplica tus monedas en una noche!' es una alerta.", [
  ["'Get free coins, just share your password!' This is… | '¡Monedas gratis, solo comparte tu contraseña!' Esto es…", "A scam | Una estafa", "A gift | Un regalo", "Safe | Seguro", "Never share passwords. | Nunca compartas contraseñas."],
  ["The best source for a science fact is… | La mejor fuente para un dato científico es…", "A trusted science site | Un sitio científico confiable", "A random comment | Un comentario al azar", "A meme | Un meme", "Check trusted sources. | Revisa fuentes confiables."],
  ["A photo looks edited. You should… | Una foto parece editada. Debes…", "Check other sources | Revisar otras fuentes", "Share it fast | Compartirla rápido", "Believe it | Creerla", "Verify before sharing. | Verifica antes de compartir."],
  ["Bitcoin has a fixed limit of… | Bitcoin tiene un límite fijo de…", "21 million coins | 21 millones", "Unlimited coins | Ilimitadas", "100 coins | 100 monedas", "Its supply is capped. | Su oferta es limitada."],
  ["An opinion is… | Una opinión es…", "What someone believes | Lo que alguien cree", "Always proven | Siempre probado", "A number | Un número", "Facts can be checked. | Los hechos se comprueban."],
]);
const nature = S("🐢", "Ocean quest | Misión oceánica", "Oceans cover most of Earth and are full of life. | Los océanos cubren la mayor parte de la Tierra.", "Sea turtles return to the beach where they hatched to lay eggs. | Las tortugas marinas regresan a su playa para poner huevos.", [
  ["How much of Earth is ocean? | ¿Cuánto de la Tierra es océano?", "About 70% | Cerca del 70%", "About 10% | Cerca del 10%", "All of it | Todo", "Most of the planet. | La mayor parte."],
  ["Whales breathe… | Las ballenas respiran…", "Air | Aire", "Water | Agua", "Sand | Arena", "They're mammals. | Son mamíferos."],
  ["Coral reefs are made by… | Los arrecifes los forman…", "Tiny animals | Animales diminutos", "Rocks only | Solo rocas", "Plastic | Plástico", "Coral polyps build them. | Los pólipos los construyen."],
  ["Plastic in the sea hurts… | El plástico en el mar daña…", "Sea animals | Animales marinos", "Nobody | A nadie", "Only boats | Solo barcos", "Animals can eat it. | Los animales lo comen."],
  ["The biggest animal ever is the… | El animal más grande es la…", "Blue whale | Ballena azul", "Shark | Tiburón", "Octopus | Pulpo", "Up to 30 m long. | Hasta 30 m."],
]);

export const GAMES = [
  journey("game-logic-maze", "game-center", "Logic Maze | Laberinto Lógico", logic),
  journey("game-word-builder", "game-center", "Word Builder | Constructor de Palabras", words),
  journey("game-fact-detective", "game-center", "Fact or Fake Detective | Detective de la Verdad", detective),
  journey("game-ocean-quest", "game-center", "Ocean Quest | Misión Oceánica", nature),
];

export const STUDIO = [
  journey("studio-art", "creative-studio", "Color & Art Lab | Laboratorio de Color y Arte", find(EXTRA_ELEMENTARY, "Art")),
  journey("studio-stories", "creative-studio", "Story Maker | Creador de Cuentos", find(EXTRA_ELEMENTARY, "Creative")),
  journey("studio-design", "creative-studio", "Design Thinking Studio | Estudio de Diseño", find(EXTRA_MIDDLE, "Creative")),
  journey("studio-ai-art", "creative-studio", "AI & Creativity | IA y Creatividad", find(EXTRA_MIDDLE, "AI")),
];
