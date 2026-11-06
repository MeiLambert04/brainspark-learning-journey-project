import type { Unit } from "../curriculum/core";
import { S } from "../curriculum/subjects/helper";
import { EXTRA_ELEMENTARY, EXTRA_HIGH, EXTRA_MIDDLE } from "../curriculum/subjects/extras";
import { journey } from "./studio-games";

const find = (list: Unit[], word: string) => list.find((u) => u.skill.en.includes(word)) ?? list[0]!;

const science = S("🌦️", "Earth science: weather and water | Ciencias de la Tierra: clima y agua", "Water moves in a cycle: it evaporates, forms clouds, falls as rain and flows back to the sea. | El agua se mueve en un ciclo: se evapora, forma nubes, cae como lluvia y vuelve al mar.", "A puddle disappears on a sunny day because the water evaporates into the air. | Un charco desaparece en un día soleado porque el agua se evapora.", [
  ["Water turning into vapor is called… | El agua que se convierte en vapor se llama…", "Evaporation | Evaporación", "Freezing | Congelación", "Melting | Fusión", "Heat turns liquid into gas. | El calor convierte líquido en gas."],
  ["Clouds are made of… | Las nubes están hechas de…", "Tiny water drops | Gotitas de agua", "Smoke | Humo", "Cotton | Algodón", "Vapor cools into droplets. | El vapor se enfría en gotitas."],
  ["Which tool measures temperature? | ¿Qué instrumento mide la temperatura?", "Thermometer | Termómetro", "Ruler | Regla", "Compass | Brújula", "Thermo = heat. | Termo = calor."],
  ["Water freezes at… | El agua se congela a…", "0 °C | 0 °C", "50 °C | 50 °C", "100 °C | 100 °C", "100 °C is boiling. | 100 °C es ebullición."],
  ["Most of Earth's fresh water is in… | La mayor parte del agua dulce está en…", "Ice and glaciers | Hielo y glaciares", "Rivers | Ríos", "Clouds | Nubes", "About two-thirds is frozen. | Cerca de dos tercios está congelada."],
]);
const space = S("🪐", "Space science: planets and stars | Ciencias del espacio: planetas y estrellas", "Earth orbits the Sun, a star. The Moon orbits Earth. | La Tierra gira alrededor del Sol, una estrella. La Luna gira alrededor de la Tierra.", "One trip of Earth around the Sun takes about 365 days — one year. | Una vuelta de la Tierra al Sol dura unos 365 días: un año.", [
  ["The Sun is a… | El Sol es una…", "Star | Estrella", "Planet | Planeta", "Moon | Luna", "It makes its own light. | Produce su propia luz."],
  ["Day and night happen because Earth… | El día y la noche ocurren porque la Tierra…", "Spins | Gira sobre sí", "Shrinks | Se encoge", "Stops | Se detiene", "One spin ≈ 24 hours. | Un giro ≈ 24 horas."],
  ["The largest planet is… | El planeta más grande es…", "Jupiter | Júpiter", "Mars | Marte", "Venus | Venus", "Jupiter is a gas giant. | Júpiter es un gigante gaseoso."],
  ["The red planet is… | El planeta rojo es…", "Mars | Marte", "Saturn | Saturno", "Earth | Tierra", "Iron dust makes it red. | El polvo de hierro lo hace rojo."],
  ["Gravity is a force that… | La gravedad es una fuerza que…", "Pulls things together | Atrae las cosas", "Pushes light away | Aleja la luz", "Makes sound | Hace sonido", "It keeps planets in orbit. | Mantiene los planetas en órbita."],
]);
const careers = S("🧑‍🚀", "Career explorer | Explorador de carreras", "Every job solves a problem for someone. Find the problem you enjoy solving. | Cada trabajo resuelve un problema. Busca el que disfrutas resolver.", "A marine biologist studies ocean life to protect it; an engineer designs things that work. | Un biólogo marino estudia la vida del océano; un ingeniero diseña cosas que funcionan.", [
  ["Who designs bridges? | ¿Quién diseña puentes?", "An engineer | Un ingeniero", "A chef | Un chef", "A pilot | Un piloto", "Engineers plan structures. | Los ingenieros planean estructuras."],
  ["Who studies animals in the ocean? | ¿Quién estudia animales del océano?", "A marine biologist | Un biólogo marino", "A banker | Un banquero", "A painter | Un pintor", "Marine = sea. | Marino = mar."],
  ["A software developer mostly… | Un programador principalmente…", "Writes code | Escribe código", "Fixes cars | Repara autos", "Grows food | Cultiva comida", "Code tells computers what to do. | El código guía a las computadoras."],
  ["A skill useful in almost every job is… | Una habilidad útil en casi todo trabajo es…", "Clear communication | Comunicación clara", "Juggling | Malabares", "Whistling | Silbar", "Teams need to understand each other. | Los equipos deben entenderse."],
  ["A new job created by AI could be… | Un trabajo nuevo creado por la IA podría ser…", "AI trainer | Entrenador de IA", "Candle maker | Hacer velas", "Town crier | Pregonero", "People teach and check AI. | Las personas enseñan y revisan la IA."],
]);
const coding = S("💻", "Coding basics: step-by-step | Programación básica: paso a paso", "Code is a list of exact steps. Computers follow them in order, using loops to repeat and 'if' to choose. | El código es una lista de pasos exactos. Las computadoras los siguen en orden, con bucles para repetir e 'if' para elegir.", "repeat 4 times: move, turn right → the robot walks a square. | repetir 4 veces: avanzar, girar a la derecha → el robot hace un cuadrado.", [
  ["A loop is used to… | Un bucle sirve para…", "Repeat steps | Repetir pasos", "Delete code | Borrar código", "Stop the computer | Apagar", "Loops repeat. | Los bucles repiten."],
  ["'If it rains, take an umbrella' is a… | 'Si llueve, lleva paraguas' es una…", "Condition | Condición", "Loop | Bucle", "Variable | Variable", "If = choose. | Si = elegir."],
  ["A bug is… | Un bug es…", "A mistake in code | Un error en el código", "A fast computer | Una computadora rápida", "A new app | Una app nueva", "Debugging fixes it. | Depurar lo arregla."],
  ["x = 3, then x = x + 2. What is x? | x = 3, luego x = x + 2. ¿Cuánto es x?", "5 | 5", "3 | 3", "32 | 32", "3 + 2 = 5."],
  ["Repeat 3 times: say 'hi'. How many 'hi'? | Repetir 3 veces: decir 'hola'. ¿Cuántos 'hola'?", "3 | 3", "1 | 1", "6 | 6", "One per repeat. | Uno por repetición."],
]);
const invent = S("💡", "Inventor's challenge | Reto del inventor", "Inventors find a problem, sketch ideas, build a prototype, test it and improve it. | Los inventores hallan un problema, dibujan ideas, hacen un prototipo, lo prueban y lo mejoran.", "Your backpack is too heavy → idea: add wheels → test → make the handle longer. | Tu mochila pesa mucho → idea: ruedas → prueba → alarga el asa.", [
  ["The first step of inventing is… | El primer paso para inventar es…", "Find a problem | Hallar un problema", "Sell it | Venderlo", "Name it | Ponerle nombre", "Start with a need. | Empieza con una necesidad."],
  ["A prototype is… | Un prototipo es…", "A first test version | Una primera versión de prueba", "The final product | El producto final", "An ad | Un anuncio", "Build cheap, learn fast. | Construye barato, aprende rápido."],
  ["Your test fails. You should… | Tu prueba falla. Debes…", "Learn and improve | Aprender y mejorar", "Give up | Rendirte", "Hide it | Esconderlo", "Failure is data. | El fallo es información."],
  ["Customers are… | Los clientes son…", "People who use your idea | Quienes usan tu idea", "Your rivals | Tus rivales", "Robots | Robots", "Ask them what they need. | Pregúntales qué necesitan."],
  ["A pitch is… | Un pitch es…", "A short idea presentation | Una presentación breve", "A long book | Un libro largo", "A song | Una canción", "Explain problem, idea, value. | Explica problema, idea y valor."],
]);
const life = S("🧭", "Life choices: my first job | Decisiones: mi primer trabajo", "Real-life choices have trade-offs. Think about time, money, safety and how others are affected. | Las decisiones tienen costos. Piensa en tiempo, dinero, seguridad y en los demás.", "You earn 50 pretend coins. Save 20, spend 25, share 5 → you still reach your goal next month. | Ganas 50 monedas de juego. Ahorras 20, gastas 25, compartes 5 → llegas a tu meta.", [
  ["You'll be late for your shift. Best move? | Llegarás tarde al trabajo. ¿Mejor opción?", "Tell your manager early | Avisar pronto al jefe", "Say nothing | No decir nada", "Skip the day | Faltar", "Honesty builds trust. | La honestidad crea confianza."],
  ["You earn 40 coins and save half. Saved? | Ganas 40 monedas y ahorras la mitad. ¿Ahorrado?", "20 | 20", "10 | 10", "40 | 40", "40 ÷ 2 = 20."],
  ["A trade-off means… | Un costo de oportunidad significa…", "Giving up one thing for another | Renunciar a algo por otra cosa", "Getting everything | Tenerlo todo", "Free stuff | Cosas gratis", "Every choice has a cost. | Toda decisión tiene costo."],
  ["Planning a trip, you should first… | Al planear un viaje, primero…", "Set a budget | Fijar un presupuesto", "Buy souvenirs | Comprar recuerdos", "Pack snacks only | Solo empacar snacks", "Know your limits. | Conoce tus límites."],
  ["A friend asks to copy your work. You… | Un amigo quiere copiar tu tarea. Tú…", "Offer to help them learn | Le ofreces ayudarle a aprender", "Let them copy | Dejas que copie", "Ignore them | Lo ignoras", "Helping ≠ copying. | Ayudar ≠ copiar."],
]);

export const LABS = [
  journey("nature-biology-1", "nature-lab", "Biology: Living Things | Biología: Seres Vivos", find(EXTRA_ELEMENTARY, "Biology")),
  journey("nature-biology-2", "nature-lab", "Biology: Cells & Genes | Biología: Células y Genes", find(EXTRA_MIDDLE, "Biology")),
  journey("nature-biology-3", "nature-lab", "Biology: Evolution & Ecology | Biología: Evolución y Ecología", find(EXTRA_HIGH, "Biology")),
  journey("nature-marine-1", "nature-lab", "Marine Biology: Ocean Life | Biología Marina: Vida Oceánica", find(EXTRA_ELEMENTARY, "Marine")),
  journey("nature-marine-2", "nature-lab", "Marine Biology: Food Webs | Biología Marina: Redes Alimentarias", find(EXTRA_MIDDLE, "Marine")),
  journey("nature-marine-3", "nature-lab", "Marine Biology: Conservation | Biología Marina: Conservación", find(EXTRA_HIGH, "Marine")),
  journey("nature-science-weather", "nature-lab", "Science: Weather & Water | Ciencias: Clima y Agua", science),
  journey("nature-science-space", "nature-lab", "Science: Planets & Stars | Ciencias: Planetas y Estrellas", space),
  journey("future-careers", "future-world", "Career Explorer | Explorador de Carreras", careers),
  journey("future-ai-1", "future-world", "How AI Learns | Cómo Aprende la IA", find(EXTRA_ELEMENTARY, "AI")),
  journey("future-ai-2", "future-world", "AI: Data, Prompts & Bias | IA: Datos, Prompts y Sesgo", find(EXTRA_MIDDLE, "AI")),
  journey("innovation-coding", "innovation-lab", "Coding Basics | Programación Básica", coding),
  journey("innovation-inventor", "innovation-lab", "Inventor's Challenge | Reto del Inventor", invent),
  journey("innovation-ai-build", "innovation-lab", "AI: Models & Ethics | IA: Modelos y Ética", find(EXTRA_HIGH, "AI")),
  journey("life-first-job", "life-simulator", "My First Job | Mi Primer Trabajo", life),
];
