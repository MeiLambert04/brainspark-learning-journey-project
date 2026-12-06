import type { ChoiceQuestion, L, LearningModule } from "../types";

const l = (en: string, es: string): L => ({ en, es });
function q(id: string, prompt: L, options: L[], answer: number, hint: L, explain: L): ChoiceQuestion {
  return { id, prompt, options, answer, hint, explain };
}

function reading(id: string, title: L, summary: L, lesson: LearningModule["lesson"], questions: ChoiceQuestion[]): LearningModule {
  return { id, category: "school", bands: ["sprout"], grades: ["K", "1", "2"], title, summary,
    skills: [title], lesson, practice: questions.slice(0, 3), quiz: questions,
    game: { type: "challenge", intro: l("Word explorer! Find the matching letter, word or story clue.", "¡Explora palabras! Encuentra la letra, palabra o pista correcta."), questions: [...questions].reverse() },
    reflection: [l("Say a new word you learned, then draw it on paper. What word did you choose?", "Di una palabra nueva y dibújala en papel. ¿Qué palabra elegiste?")],
  };
}

export const READING_MODULES: LearningModule[] = [
  reading("reading-first-sounds", l("First sounds & letters", "Mis primeros sonidos y letras"), l("Ages 4–5 · Listen, spot letters and match first sounds.", "Edades 4–5 · Escucha, reconoce letras y une sonidos iniciales."), [
    { emoji: "🔤", title: l("Letters have sounds", "Las letras tienen sonidos"), body: l("M says mmm, as in moon. S says sss, as in sun. Say the sounds slowly with a grown-up, then look at M and S.", "M suena mmm, como en mano. S suena sss, como en sol. Di los sonidos despacio con un adulto y mira las letras M y S.") },
    { emoji: "☀️", title: l("Listen to the beginning", "Escucha el comienzo"), body: l("Sun starts with the sss sound. Moon starts with mmm. Say sun and moon. Which sound do your lips make first?", "Sol empieza con sss. Mano empieza con mmm. Di sol y mano. ¿Qué sonido haces primero?") },
    { emoji: "🧩", title: l("Big and small letters", "Mayúsculas y minúsculas"), body: l("M and m are the same letter. S and s are the same letter too. Point to each pair and say its sound.", "M y m son la misma letra. S y s también. Señala cada pareja y di su sonido.") },
  ], [
    q("reading-sound-1", l("☀️ Sun begins with which letter?", "☀️ ¿Con qué letra empieza sol?"), [l("M", "M"), l("S", "S"), l("T", "T")], 1, l("Stretch the first sound in sun.", "Alarga el primer sonido de sol."), l("Sun begins with S, the sss sound.", "Sol empieza con S, el sonido sss.")),
    q("reading-sound-2", l("🌙 Moon begins with which letter?", "✋ ¿Con qué letra empieza mano?"), [l("M", "M"), l("S", "S"), l("A", "A")], 0, l("Close your lips and say mmm.", "Junta los labios y di mmm."), l("Moon starts with M.", "Mano empieza con M.")),
    q("reading-sound-3", l("Which little letter matches M?", "¿Qué minúscula corresponde a M?"), [l("s", "s"), l("t", "t"), l("m", "m")], 2, l("Find the letter with two little humps.", "Busca la letra con dos montañitas."), l("M and m are the same letter.", "M y m son la misma letra.")),
    q("reading-sound-4", l("Which word starts with S?", "¿Qué palabra empieza con S?"), [l("Moon 🌙", "Mano ✋"), l("Sun ☀️", "Sol ☀️"), l("Map 🗺️", "Mesa 🪑")], 1, l("Listen for sss at the beginning.", "Escucha sss al principio."), l("Sun begins with S.", "Sol empieza con S.")),
  ]),
  reading("reading-blend-words", l("Build little words", "Construye palabras"), l("Ages 5–6 · Blend sounds to read your first words.", "Edades 5–6 · Une sonidos para leer tus primeras palabras."), [
    { emoji: "🐱", title: l("Slide sounds together", "Une los sonidos"), body: l("Say the sounds for c, a and t slowly, without adding extra vowel sounds. Slide them together: cat. Point to each letter as you say it.", "Di los sonidos de s, o y l despacio. Júntalos: sol. Señala cada letra mientras dices su sonido.") },
    { emoji: "🗺️", title: l("A new first sound", "Lee en partes"), body: l("Read m, a, p. Join the sounds: map. Now read c, a, t again. The first sound helps you tell the words apart.", "Lee ma y pa. Júntalos: mapa. Ahora lee me y sa: mesa. Señala cada sílaba y luego di la palabra entera.") },
    { emoji: "☀️", title: l("Look at every letter", "Mira todas las letras"), body: l("Sun has s, u, n. Read each sound and join them. Do not guess from the picture alone; check every letter.", "Sol tiene s, o, l. Lee cada sonido y júntalos. No adivines solo por el dibujo; mira todas las letras.") },
  ], [
    q("reading-blend-1", l("Join c, a, t. Which word did you build?", "Une s, o, l. ¿Qué palabra formaste?"), [l("map", "mapa"), l("cat", "sol"), l("sun", "mesa")], 1, l("Slide the three letter sounds together.", "Une los tres sonidos."), l("c, a, t makes cat.", "s, o, l forma sol.")),
    q("reading-blend-2", l("🗺️ Which word names this picture?", "🗺️ ¿Qué palabra nombra este dibujo?"), [l("map", "mapa"), l("cat", "sol"), l("sun", "mesa")], 0, l("The word begins with m.", "La palabra comienza con ma."), l("A map shows places.", "Un mapa muestra lugares.")),
    q("reading-blend-3", l("What is the last letter in cat?", "¿Cuál es la última letra de sol?"), [l("c", "s"), l("a", "o"), l("t", "l")], 2, l("Move your finger to the end of the word.", "Lleva tu dedo al final de la palabra."), l("Cat ends with t.", "Sol termina con l.")),
    q("reading-blend-4", l("☀️ Choose the word sun.", "🪑 Une me y sa. Elige la palabra."), [l("cat", "mapa"), l("sun", "mesa"), l("map", "sol")], 1, l("Check all the letters, beginning with s.", "Busca la palabra que empieza con me."), l("s, u, n spells sun.", "Me y sa forman mesa.")),
  ]),
  reading("reading-first-sentences", l("My first sentences", "Mis primeras oraciones"), l("Ages 6–7 · Read short sentences and notice spaces and full stops.", "Edades 6–7 · Lee oraciones cortas y observa espacios y puntos."), [
    { emoji: "📖", title: l("One word at a time", "Una palabra a la vez"), body: l("I see a cat. Point to I, see, a and cat. Spaces show where each word ends. Read the sentence again smoothly.", "Veo un gato. Señala Veo, un y gato. Los espacios separan las palabras. Lee otra vez sin detenerte tanto.") },
    { emoji: "🐱", title: l("Read and picture it", "Lee e imagina"), body: l("The cat sits. Imagine a cat sitting. Reading tells us who is there and what they do.", "El gato salta. Imagina un gato saltando. La lectura dice quién está y qué hace.") },
    { emoji: "🛑", title: l("Stop at the dot", "Pausa en el punto"), body: l("A full stop is a little dot at the end of a sentence. Take a small pause there. I see a cat. The cat sits.", "El punto es un puntito al final de una oración. Haz una pausa corta. Veo un gato. El gato salta.") },
  ], [
    q("reading-sentence-1", l("Read: I see a cat. What do I see?", "Lee: Veo un gato. ¿Qué veo?"), [l("A dog 🐶", "Un perro 🐶"), l("A cat 🐱", "Un gato 🐱"), l("A sun ☀️", "Un sol ☀️")], 1, l("Look at the last word.", "Mira la última palabra."), l("The sentence says I see a cat.", "La oración dice Veo un gato.")),
    q("reading-sentence-2", l("Read: The cat sits. What does the cat do?", "Lee: El gato salta. ¿Qué hace el gato?"), [l("Sits", "Salta"), l("Runs", "Corre"), l("Swims", "Nada")], 0, l("Find the action word.", "Busca la palabra de acción."), l("Sits tells what the cat does.", "Salta dice lo que hace el gato.")),
    q("reading-sentence-3", l("How many words are in: I see a cat?", "¿Cuántas palabras hay en: Veo un gato?"), [l("2", "2"), l("3", "4"), l("4", "3")], 2, l("Touch each word, using the spaces.", "Toca cada palabra y mira los espacios."), l("I, see, a, cat: four words.", "Veo, un, gato: tres palabras.")),
    q("reading-sentence-4", l("Which mark ends this sentence: The cat sits", "¿Qué signo termina esta oración: El gato salta"), [l("A space", "Un espacio"), l("A full stop .", "Un punto ."), l("The letter M", "La letra M")], 1, l("Find the little dot.", "Busca el puntito."), l("A full stop ends a sentence.", "Un punto termina una oración.")),
  ]),
  reading("reading-little-story", l("A little story", "Un pequeño cuento"), l("Ages 7 · Read a short story, follow events and find clues.", "Edad 7 · Lee un cuento corto, ordena sucesos y busca pistas."), [
    { emoji: "🌱", title: l("Sam plants a seed", "Ana planta una semilla"), body: l("Sam puts a seed in a pot. Sam adds water. The pot sits by a sunny window.", "Ana pone una semilla en una maceta. Ana le echa agua. La maceta está junto a una ventana soleada.") },
    { emoji: "🌿", title: l("Something grows", "Algo crece"), body: l("Each day, Sam checks the pot. After a week, a little green shoot appears. Sam smiles.", "Cada día Ana mira la maceta. Después de una semana aparece un pequeño brote verde. Ana sonríe.") },
    { emoji: "🔎", title: l("Find a story clue", "Busca una pista"), body: l("Who plants the seed? Sam. What happens first? Sam puts the seed in a pot. Sam smiles when the shoot appears; that is a clue Sam feels happy.", "¿Quién planta la semilla? Ana. ¿Qué pasa primero? Ana pone la semilla en la maceta. Ana sonríe cuando aparece el brote; esa pista indica que está feliz.") },
  ], [
    q("reading-story-1", l("Who plants the seed?", "¿Quién planta la semilla?"), [l("A cat", "Un gato"), l("Sam", "Ana"), l("A bird", "Un pájaro")], 1, l("Look at the first sentence of the story.", "Mira la primera oración del cuento."), l("Sam puts a seed in a pot.", "Ana pone una semilla en una maceta.")),
    q("reading-story-2", l("What happens first?", "¿Qué pasa primero?"), [l("Sam puts a seed in a pot.", "Ana pone una semilla en la maceta."), l("A shoot appears.", "Aparece un brote."), l("Sam smiles at the shoot.", "Ana sonríe al brote.")], 0, l("Go back to the beginning.", "Vuelve al comienzo."), l("Planting the seed happens before it grows.", "Se planta la semilla antes de que crezca.")),
    q("reading-story-3", l("Where is the pot?", "¿Dónde está la maceta?"), [l("In a cupboard", "En un armario"), l("Under a bed", "Bajo una cama"), l("By a sunny window", "Junto a una ventana soleada")], 2, l("Find the place in the first part.", "Busca el lugar en la primera parte."), l("The pot is by a sunny window.", "La maceta está junto a una ventana soleada.")),
    q("reading-story-4", l("Sam smiles at the new shoot. How does Sam probably feel?", "Ana sonríe al ver el brote. ¿Cómo se siente probablemente?"), [l("Angry", "Enojada"), l("Happy", "Feliz"), l("Scared", "Asustada")], 1, l("A smile is a feeling clue.", "Una sonrisa es una pista de emoción."), l("The smile suggests Sam is happy.", "La sonrisa sugiere que Ana está feliz.")),
  ]),
];