import type { L } from "./types";

type Project = {
  id: string;
  icon: string;
  title: L;
  summary: L;
  time: L;
  materials: L[];
  steps: L[];
  question: L;
};

const l = (en: string, es: string): L => ({ en, es });

export const HANDS_ON_PROJECTS: Project[] = [
  {
    id: "paper-bridge",
    icon: "🌉",
    title: l("Build a paper bridge", "Construye un puente de papel"),
    summary: l(
      "Can folds make paper hold more weight?",
      "¿Puede el papel soportar más peso si lo doblas?",
    ),
    time: l("15 minutes", "15 minutos"),
    materials: [
      l("Two sheets of the same paper", "Dos hojas del mismo papel"),
      l("Two books about the same height", "Dos libros de aproximadamente la misma altura"),
      l("Several blocks of the same size", "Varios bloques del mismo tamaño"),
      l("A pencil and paper for your results", "Lápiz y papel para los resultados"),
    ],
    steps: [
      l(
        "Set the books one hand-width apart on a low, steady surface. Lay one flat sheet across the gap.",
        "Separa los libros el ancho de una mano sobre una superficie baja y estable. Coloca una hoja plana sobre el espacio.",
      ),
      l(
        "Predict how many blocks the bridge can hold. Set blocks in the middle one at a time. Write down how many it held before it sagged into the gap.",
        "Predice cuántos bloques soportará. Ponlos en el centro de uno en uno. Anota cuántos sostuvo antes de hundirse.",
      ),
      l(
        "Fold the second sheet back and forth like a fan. Set it across the same gap. Repeat the test using the same blocks.",
        "Dobla la segunda hoja de un lado a otro, como un abanico. Ponla sobre el mismo espacio. Repite la prueba con los mismos bloques.",
      ),
    ],
    question: l(
      "Which bridge held more blocks? Draw the shape that held the most.",
      "¿Qué puente sostuvo más bloques? Dibuja la forma que sostuvo más.",
    ),
  },
  {
    id: "foil-boat",
    icon: "⛵",
    title: l("Make a floating foil boat", "Haz un barco flotante de aluminio"),
    summary: l(
      "Build two boat shapes and see which can carry more cargo.",
      "Construye dos formas de barco y descubre cuál lleva más carga.",
    ),
    time: l("20 minutes", "20 minutos"),
    materials: [
      l("Two equal squares of aluminum foil", "Dos cuadrados iguales de papel aluminio"),
      l(
        "A shallow bowl with a little water and a towel",
        "Un tazón poco profundo con un poco de agua y una toalla",
      ),
      l("Several matching blocks or large counters", "Varios bloques iguales o fichas grandes"),
    ],
    steps: [
      l(
        "Fold one foil square into a wide boat with raised edges. Make the second into a narrower boat.",
        "Dobla un cuadrado para hacer un barco ancho con bordes altos. Haz un barco más estrecho con el segundo.",
      ),
      l(
        "Put the first boat in the bowl. Add one piece of cargo at a time and count how many it carries before water spills in.",
        "Pon el primer barco en el tazón. Agrega la carga de una pieza a la vez y cuenta cuántas piezas lleva antes de que entre agua.",
      ),
      l(
        "Test the second boat with the same cargo. Empty the bowl when you finish.",
        "Prueba el segundo barco con la misma carga. Vacía el tazón al terminar.",
      ),
    ],
    question: l(
      "Which shape held more? What happens if all the cargo goes on one side?",
      "¿Qué forma soportó más? ¿Qué pasa si pones toda la carga de un lado?",
    ),
  },
  {
    id: "paper-spinner",
    icon: "🍃",
    title: l("Make a paper spinner", "Haz un molinillo de papel"),
    summary: l(
      "Change the wings and see how a paper spinner falls.",
      "Cambia las alas y observa cómo cae el molinillo de papel.",
    ),
    time: l("15 minutes", "15 minutos"),
    materials: [
      l("A sheet of paper", "Una hoja de papel"),
      l("A pencil to draw what you see", "Un lápiz para dibujar lo que observes"),
      l(
        "Child-safe scissors and a grown-up to help with cutting",
        "Tijeras infantiles y un adulto que ayude a cortar",
      ),
    ],
    steps: [
      l(
        "Ask a grown-up to cut two matching strips of paper and cut a slit halfway down each strip from one end.",
        "Pide a un adulto que corte dos tiras iguales y haga un corte en el centro de cada tira desde un extremo hasta la mitad.",
      ),
      l(
        "Fold the two halves above the slit in opposite directions to make wings. Make the wings on one spinner bend farther than the other’s.",
        "Dobla las dos mitades encima del corte en direcciones opuestas para formar alas. Dobla más las alas de uno de los molinillos.",
      ),
      l(
        "Drop each spinner from shoulder height while standing on the floor. Repeat three times and watch how it moves.",
        "Suelta cada molinillo desde la altura de tus hombros con los pies en el piso. Repite tres veces y mira cómo se mueve.",
      ),
    ],
    question: l(
      "Did either spinner turn more or stay in the air longer? Draw what you observed.",
      "¿Algún molinillo giró más o duró más tiempo en el aire? Dibuja lo que observaste.",
    ),
  },
];
