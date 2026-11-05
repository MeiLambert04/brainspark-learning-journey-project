import type { GradePlan, RawQ, Unit } from "./core";
import { l, numQ } from "./core";
import type { L } from "../types";
import { G3, G4, G5 } from "./subjects/elementary";
import { G6, G7, G8 } from "./subjects/middle";
import { G9, G10, G11, G12 } from "./subjects/high";
import { EXTRA_ELEMENTARY, EXTRA_MIDDLE, EXTRA_HIGH } from "./subjects/extras";

/** Alternate math with subjects so every week brings a different class. */
function mix(math: Unit[], subj: Unit[], extra: Unit[], shift: number): Unit[] {
  const ex = [...extra.slice(shift % extra.length), ...extra.slice(0, shift % extra.length)];
  const out: Unit[] = []; const n = Math.max(math.length, subj.length, ex.length);
  for (let i = 0; i < n; i++) { if (math[i]) out.push(math[i]!); if (subj[i]) out.push(subj[i]!); if (ex[i]) out.push(ex[i]!); }
  return out;
}

/** Compact numeric unit: each q(n) returns [prompt, answer, explain]. */
type Q = (n: number) => [L, number, L];
function u(emoji: string, skill: L, idea: L, example: (n: number) => L, qs: Q[], neg = false): Unit {
  return {
    emoji, skill, idea, example,
    make: (n): RawQ[] => qs.map((q, i) => { const [p, a, e] = q(n + i); return numQ(p, a, n + i, e, [], neg); }),
  };
}
const eq = (en: string, es: string, a: number, ee: string, ex: string): [L, number, L] => [l(en, es), a, l(ee, ex)];

const g3: Unit[] = [
  u("✖️", l("Multiplication as equal groups", "Multiplicación como grupos iguales"), l("Multiplying means adding equal groups: 3 × 4 is 3 groups of 4.", "Multiplicar es sumar grupos iguales: 3 × 4 son 3 grupos de 4."), (n) => l(`${n} bags with 3 apples each: ${n} × 3 = ${n * 3}.`, `${n} bolsas con 3 manzanas cada una: ${n} × 3 = ${n * 3}.`), [
    (n) => eq(`${n} × 3 = ?`, `${n} × 3 = ¿?`, n * 3, `${n} groups of 3.`, `${n} grupos de 3.`),
    (n) => eq(`${n} × 4 = ?`, `${n} × 4 = ¿?`, n * 4, `Double ${n} twice.`, `Duplica ${n} dos veces.`),
    (n) => eq(`${n} rows of 5 chairs. How many chairs?`, `${n} filas de 5 sillas. ¿Cuántas sillas?`, n * 5, `${n} × 5.`, `${n} × 5.`),
    (n) => eq(`${n} × 2 = ?`, `${n} × 2 = ¿?`, n * 2, "Double it.", "Duplícalo."),
    (n) => eq(`6 × ${n} = ?`, `6 × ${n} = ¿?`, 6 * n, "Order doesn't matter in multiplication.", "El orden no importa al multiplicar."),
  ]),
  u("➗", l("Division as sharing", "División como repartir"), l("Dividing shares a total into equal groups. 12 ÷ 3 = 4 because 3 × 4 = 12.", "Dividir reparte un total en grupos iguales. 12 ÷ 3 = 4 porque 3 × 4 = 12."), (n) => l(`${n * 4} stickers shared by 4 friends: ${n * 4} ÷ 4 = ${n} each.`, `${n * 4} calcomanías entre 4 amigos: ${n * 4} ÷ 4 = ${n} cada uno.`), [
    (n) => eq(`${n * 3} ÷ 3 = ?`, `${n * 3} ÷ 3 = ¿?`, n, `3 × ${n} = ${n * 3}.`, `3 × ${n} = ${n * 3}.`),
    (n) => eq(`${n * 5} ÷ 5 = ?`, `${n * 5} ÷ 5 = ¿?`, n, "Think of the 5s table.", "Piensa en la tabla del 5."),
    (n) => eq(`${n * 2} cookies for 2 kids. Each gets?`, `${n * 2} galletas para 2 niños. ¿Cuántas cada uno?`, n, "Split in half.", "Divide a la mitad."),
    (n) => eq(`${n * 4} ÷ 4 = ?`, `${n * 4} ÷ 4 = ¿?`, n, `4 × ${n} = ${n * 4}.`, `4 × ${n} = ${n * 4}.`),
    (n) => eq(`${n * 6} ÷ ${n} = ?`, `${n * 6} ÷ ${n} = ¿?`, 6, `${n} × 6 = ${n * 6}.`, `${n} × 6 = ${n * 6}.`),
  ]),
  u("📐", l("Area and perimeter", "Área y perímetro"), l("Perimeter is the distance around a shape; area is the squares that cover it.", "El perímetro es la distancia alrededor; el área son los cuadrados que la cubren."), (n) => l(`A ${n} × 3 rectangle: area ${n * 3}, perimeter ${2 * (n + 3)}.`, `Un rectángulo de ${n} × 3: área ${n * 3}, perímetro ${2 * (n + 3)}.`), [
    (n) => eq(`Area of a ${n} × 2 rectangle?`, `¿Área de un rectángulo de ${n} × 2?`, n * 2, "Length × width.", "Largo × ancho."),
    (n) => eq(`Perimeter of a ${n} × 2 rectangle?`, `¿Perímetro de un rectángulo de ${n} × 2?`, 2 * (n + 2), "Add all four sides.", "Suma los cuatro lados."),
    (n) => eq(`Area of a square with side ${n}?`, `¿Área de un cuadrado de lado ${n}?`, n * n, `${n} × ${n}.`, `${n} × ${n}.`),
    (n) => eq(`Perimeter of a square with side ${n}?`, `¿Perímetro de un cuadrado de lado ${n}?`, 4 * n, "4 equal sides.", "4 lados iguales."),
    (n) => eq(`A garden is ${n} m by 5 m. Area?`, `Un jardín mide ${n} m por 5 m. ¿Área?`, 5 * n, "Length × width.", "Largo × ancho."),
  ]),
];

const g4: Unit[] = [
  u("🔢", l("Multi-digit multiplication", "Multiplicación de varias cifras"), l("Break big numbers apart: 23 × 4 = 20 × 4 + 3 × 4.", "Separa números grandes: 23 × 4 = 20 × 4 + 3 × 4."), (n) => l(`1${n} × 4 = 10 × 4 + ${n} × 4 = ${(10 + n) * 4}.`, `1${n} × 4 = 10 × 4 + ${n} × 4 = ${(10 + n) * 4}.`), [
    (n) => eq(`1${n} × 3 = ?`, `1${n} × 3 = ¿?`, (10 + n) * 3, "Split into 10 and ones.", "Separa en 10 y unidades."),
    (n) => eq(`2${n} × 2 = ?`, `2${n} × 2 = ¿?`, (20 + n) * 2, "Double each part.", "Duplica cada parte."),
    (n) => eq(`${n}0 × 4 = ?`, `${n}0 × 4 = ¿?`, n * 40, "Multiply, then add the zero.", "Multiplica y añade el cero."),
    (n) => eq(`1${n} × 5 = ?`, `1${n} × 5 = ¿?`, (10 + n) * 5, "50 plus the ones part.", "50 más la parte de unidades."),
    (n) => eq(`${n} × 100 = ?`, `${n} × 100 = ¿?`, n * 100, "Add two zeros.", "Añade dos ceros."),
  ]),
  u("🍕", l("Equivalent fractions", "Fracciones equivalentes"), l("Multiply top and bottom by the same number to get an equal fraction: 1/2 = 2/4.", "Multiplica arriba y abajo por el mismo número: 1/2 = 2/4."), (n) => l(`1/2 = ${n}/${2 * n}: multiply both by ${n}.`, `1/2 = ${n}/${2 * n}: multiplica ambos por ${n}.`), [
    (n) => eq(`1/2 = ?/${2 * n}`, `1/2 = ¿?/${2 * n}`, n, `Multiply by ${n}.`, `Multiplica por ${n}.`),
    (n) => eq(`1/3 = ?/${3 * n}`, `1/3 = ¿?/${3 * n}`, n, `Multiply by ${n}.`, `Multiplica por ${n}.`),
    (n) => eq(`2/5 = ?/${5 * n}`, `2/5 = ¿?/${5 * n}`, 2 * n, `2 × ${n}.`, `2 × ${n}.`),
    (n) => eq(`${n}/${2 * n} = ?/2`, `${n}/${2 * n} = ¿?/2`, 1, "Simplify: it's one half.", "Simplifica: es un medio."),
    (n) => eq(`3/4 = ?/${4 * n}`, `3/4 = ¿?/${4 * n}`, 3 * n, `3 × ${n}.`, `3 × ${n}.`),
  ]),
  u("📏", l("Measurement conversions", "Conversión de medidas"), l("1 m = 100 cm, 1 kg = 1000 g, 1 hour = 60 minutes.", "1 m = 100 cm, 1 kg = 1000 g, 1 hora = 60 minutos."), (n) => l(`${n} m = ${n * 100} cm.`, `${n} m = ${n * 100} cm.`), [
    (n) => eq(`${n} m = ? cm`, `${n} m = ¿? cm`, n * 100, "× 100.", "× 100."),
    (n) => eq(`${n} hours = ? minutes`, `${n} horas = ¿? minutos`, n * 60, "× 60.", "× 60."),
    (n) => eq(`${n} kg = ? g`, `${n} kg = ¿? g`, n * 1000, "× 1000.", "× 1000."),
    (n) => eq(`${n * 100} cm = ? m`, `${n * 100} cm = ¿? m`, n, "÷ 100.", "÷ 100."),
    (n) => eq(`${n} minutes = ? seconds`, `${n} minutos = ¿? segundos`, n * 60, "× 60.", "× 60."),
  ]),
];

const g5: Unit[] = [
  u("💲", l("Decimals and money", "Decimales y dinero"), l("Decimals show parts of a whole: 0.5 is half, 0.25 is a quarter.", "Los decimales muestran partes: 0.5 es medio, 0.25 es un cuarto."), (n) => l(`${n} × 0.5 = ${n * 0.5}.`, `${n} × 0.5 = ${n * 0.5}.`), [
    (n) => eq(`${n} × 10 = ? (tenths: ${n / 10} × 100)`, `${n} × 10 = ¿? (décimas: ${n / 10} × 100)`, n * 10, "Shift the decimal.", "Mueve el punto decimal."),
    (n) => eq(`How many quarters (0.25) make ${n} whole coins?`, `¿Cuántos cuartos (0.25) hacen ${n} monedas enteras?`, n * 4, "4 quarters per whole.", "4 cuartos por entero."),
    (n) => eq(`${n}.5 + ${n}.5 = ?`, `${n}.5 + ${n}.5 = ¿?`, 2 * n + 1, "The halves make 1.", "Los medios hacen 1."),
    (n) => eq(`How many tenths in ${n}?`, `¿Cuántas décimas hay en ${n}?`, n * 10, "10 tenths per whole.", "10 décimas por entero."),
    (n) => eq(`${n * 100} ÷ 100 = ?`, `${n * 100} ÷ 100 = ¿?`, n, "Shift left two places.", "Mueve dos lugares."),
  ]),
  u("📦", l("Volume", "Volumen"), l("Volume = length × width × height, measured in cubes.", "Volumen = largo × ancho × alto, medido en cubos."), (n) => l(`A ${n} × 2 × 3 box holds ${n * 6} cubes.`, `Una caja de ${n} × 2 × 3 contiene ${n * 6} cubos.`), [
    (n) => eq(`Volume of ${n} × 2 × 2?`, `¿Volumen de ${n} × 2 × 2?`, n * 4, "Multiply all three.", "Multiplica los tres."),
    (n) => eq(`Volume of ${n} × 3 × 1?`, `¿Volumen de ${n} × 3 × 1?`, n * 3, "Multiply all three.", "Multiplica los tres."),
    (n) => eq(`Cube with edge ${n}: volume?`, `Cubo de arista ${n}: ¿volumen?`, n ** 3, `${n}³.`, `${n}³.`),
    (n) => eq(`Box ${n} × 5 × 2?`, `Caja ${n} × 5 × 2?`, n * 10, "5 × 2 = 10 first.", "Primero 5 × 2 = 10."),
    (n) => eq(`Base area ${n * 2}, height 3. Volume?`, `Área base ${n * 2}, altura 3. ¿Volumen?`, n * 6, "Base × height.", "Base × altura."),
  ]),
  u("🧮", l("Order of operations", "Orden de las operaciones"), l("Parentheses first, then × and ÷, then + and −.", "Primero paréntesis, luego × y ÷, luego + y −."), (n) => l(`2 + ${n} × 3 = 2 + ${n * 3} = ${2 + n * 3}.`, `2 + ${n} × 3 = 2 + ${n * 3} = ${2 + n * 3}.`), [
    (n) => eq(`2 + ${n} × 3 = ?`, `2 + ${n} × 3 = ¿?`, 2 + 3 * n, "Multiply first.", "Multiplica primero."),
    (n) => eq(`(2 + ${n}) × 3 = ?`, `(2 + ${n}) × 3 = ¿?`, 3 * (2 + n), "Parentheses first.", "Paréntesis primero."),
    (n) => eq(`${n * 4} ÷ 4 + 1 = ?`, `${n * 4} ÷ 4 + 1 = ¿?`, n + 1, "Divide first.", "Divide primero."),
    (n) => eq(`10 − ${n} + 5 = ?`, `10 − ${n} + 5 = ¿?`, 15 - n, "Left to right.", "De izquierda a derecha."),
    (n) => eq(`${n} × (4 − 2) = ?`, `${n} × (4 − 2) = ¿?`, 2 * n, "Parentheses first.", "Paréntesis primero."),
  ], true),
];

const g6: Unit[] = [
  u("⚖️", l("Ratios and rates", "Razones y tasas"), l("A ratio compares two amounts. A unit rate tells how much per one.", "Una razón compara dos cantidades. Una tasa unitaria dice cuánto por uno."), (n) => l(`${n * 3} km in 3 hours = ${n} km per hour.`, `${n * 3} km en 3 horas = ${n} km por hora.`), [
    (n) => eq(`${n * 3} km in 3 h. km per hour?`, `${n * 3} km en 3 h. ¿km por hora?`, n, "Divide by 3.", "Divide entre 3."),
    (n) => eq(`2:3 = ${2 * n}:?`, `2:3 = ${2 * n}:¿?`, 3 * n, `Scale by ${n}.`, `Escala por ${n}.`),
    (n) => eq(`${n} pencils cost ${n * 2} coins. Cost of 1?`, `${n} lápices cuestan ${n * 2} monedas. ¿Costo de 1?`, 2, "Total ÷ count.", "Total ÷ cantidad."),
    (n) => eq(`1:${n} = 5:?`, `1:${n} = 5:¿?`, 5 * n, "Scale by 5.", "Escala por 5."),
    (n) => eq(`${n} boys, ${n * 2} girls. Girls per boy?`, `${n} niños, ${n * 2} niñas. ¿Niñas por niño?`, 2, "Unit rate.", "Tasa unitaria."),
  ]),
  u("💯", l("Percentages", "Porcentajes"), l("Percent means 'out of 100'. 25% of 80 = 20.", "Por ciento significa 'de cada 100'. 25% de 80 = 20."), (n) => l(`10% of ${n * 10} = ${n}.`, `10% de ${n * 10} = ${n}.`), [
    (n) => eq(`10% of ${n * 10}?`, `¿10% de ${n * 10}?`, n, "Divide by 10.", "Divide entre 10."),
    (n) => eq(`50% of ${n * 4}?`, `¿50% de ${n * 4}?`, n * 2, "Half.", "La mitad."),
    (n) => eq(`25% of ${n * 4}?`, `¿25% de ${n * 4}?`, n, "A quarter.", "Un cuarto."),
    (n) => eq(`${n} out of 10 is what %?`, `${n} de 10, ¿qué %?`, n * 10, "× 10.", "× 10."),
    (n) => eq(`A ${n * 10}-coin toy is 10% off. Discount?`, `Un juguete de ${n * 10} monedas con 10% menos. ¿Descuento?`, n, "10% of the price.", "10% del precio."),
  ]),
  u("🔤", l("Expressions and one-step equations", "Expresiones y ecuaciones de un paso"), l("A variable stands for a number. Undo operations to solve: x + 3 = 7 → x = 4.", "Una variable representa un número. Deshaz operaciones: x + 3 = 7 → x = 4."), (n) => l(`x + 5 = ${n + 5} → x = ${n}.`, `x + 5 = ${n + 5} → x = ${n}.`), [
    (n) => eq(`x + 5 = ${n + 5}. x = ?`, `x + 5 = ${n + 5}. ¿x?`, n, "Subtract 5.", "Resta 5."),
    (n) => eq(`3x = ${3 * n}. x = ?`, `3x = ${3 * n}. ¿x?`, n, "Divide by 3.", "Divide entre 3."),
    (n) => eq(`If y = ${n}, 2y + 1 = ?`, `Si y = ${n}, ¿2y + 1?`, 2 * n + 1, "Substitute.", "Sustituye."),
    (n) => eq(`x − 4 = ${n}. x = ?`, `x − 4 = ${n}. ¿x?`, n + 4, "Add 4.", "Suma 4."),
    (n) => eq(`x/2 = ${n}. x = ?`, `x/2 = ${n}. ¿x?`, 2 * n, "Multiply by 2.", "Multiplica por 2."),
  ]),
];

const g7: Unit[] = [
  u("🌡️", l("Integers", "Números enteros"), l("Negative numbers are below zero, like cold temperatures or debts.", "Los negativos están bajo cero, como el frío o las deudas."), (n) => l(`−${n} + ${n + 3} = 3.`, `−${n} + ${n + 3} = 3.`), [
    (n) => eq(`−${n} + ${n + 3} = ?`, `−${n} + ${n + 3} = ¿?`, 3, "Move right on the number line.", "Muévete a la derecha en la recta."),
    (n) => eq(`${n} − ${n + 4} = ?`, `${n} − ${n + 4} = ¿?`, -4, "Go below zero.", "Baja de cero."),
    (n) => eq(`−${n} × −2 = ?`, `−${n} × −2 = ¿?`, 2 * n, "Negative × negative = positive.", "Negativo × negativo = positivo."),
    (n) => eq(`−${n * 3} ÷ 3 = ?`, `−${n * 3} ÷ 3 = ¿?`, -n, "Signs differ → negative.", "Signos distintos → negativo."),
    (n) => eq(`It's −${n}°C, warms 10°. Now?`, `Hace −${n}°C, sube 10°. ¿Ahora?`, 10 - n, "Add 10.", "Suma 10."),
  ], true),
  u("🧩", l("Two-step equations", "Ecuaciones de dos pasos"), l("Undo addition/subtraction first, then multiplication/division.", "Deshaz primero sumas/restas, luego multiplicación/división."), (n) => l(`2x + 3 = ${2 * n + 3} → 2x = ${2 * n} → x = ${n}.`, `2x + 3 = ${2 * n + 3} → 2x = ${2 * n} → x = ${n}.`), [
    (n) => eq(`2x + 3 = ${2 * n + 3}. x = ?`, `2x + 3 = ${2 * n + 3}. ¿x?`, n, "Subtract 3, divide by 2.", "Resta 3, divide entre 2."),
    (n) => eq(`3x − 1 = ${3 * n - 1}. x = ?`, `3x − 1 = ${3 * n - 1}. ¿x?`, n, "Add 1, divide by 3.", "Suma 1, divide entre 3."),
    (n) => eq(`5x + 2 = ${5 * n + 2}. x = ?`, `5x + 2 = ${5 * n + 2}. ¿x?`, n, "Subtract 2, divide by 5.", "Resta 2, divide entre 5."),
    (n) => eq(`x/3 + 1 = ${n + 1}. x = ?`, `x/3 + 1 = ${n + 1}. ¿x?`, 3 * n, "Subtract 1, × 3.", "Resta 1, × 3."),
    (n) => eq(`4x − ${n} = ${3 * n}. x = ?`, `4x − ${n} = ${3 * n}. ¿x?`, n, `Add ${n}, divide by 4.`, `Suma ${n}, divide entre 4.`),
  ]),
  u("⭕", l("Circles", "Círculos"), l("Diameter = 2 × radius. Circumference ≈ 3 × diameter (π ≈ 3.14).", "Diámetro = 2 × radio. Circunferencia ≈ 3 × diámetro (π ≈ 3.14)."), (n) => l(`Radius ${n} → diameter ${2 * n}.`, `Radio ${n} → diámetro ${2 * n}.`), [
    (n) => eq(`Radius ${n}. Diameter?`, `Radio ${n}. ¿Diámetro?`, 2 * n, "Double the radius.", "Duplica el radio."),
    (n) => eq(`Diameter ${2 * n}. Radius?`, `Diámetro ${2 * n}. ¿Radio?`, n, "Half the diameter.", "La mitad del diámetro."),
    (n) => eq(`Using π ≈ 3, circumference with diameter ${n}?`, `Con π ≈ 3, ¿circunferencia con diámetro ${n}?`, 3 * n, "π × d.", "π × d."),
    (n) => eq(`Using π ≈ 3, area with radius ${n}?`, `Con π ≈ 3, ¿área con radio ${n}?`, 3 * n * n, "π × r².", "π × r²."),
    (n) => eq(`Using π ≈ 3, circumference with radius ${n}?`, `Con π ≈ 3, ¿circunferencia con radio ${n}?`, 6 * n, "2 × π × r.", "2 × π × r."),
  ]),
];

const g8: Unit[] = [
  u("📈", l("Linear functions and slope", "Funciones lineales y pendiente"), l("y = mx + b: m is the slope (rise over run), b is where it crosses the y-axis.", "y = mx + b: m es la pendiente, b el corte con el eje y."), (n) => l(`y = 2x + ${n}: when x = 3, y = ${6 + n}.`, `y = 2x + ${n}: cuando x = 3, y = ${6 + n}.`), [
    (n) => eq(`y = 2x + ${n}. y when x = 3?`, `y = 2x + ${n}. ¿y si x = 3?`, 6 + n, "Substitute.", "Sustituye."),
    (n) => eq(`Slope through (0,0) and (1,${n})?`, `¿Pendiente entre (0,0) y (1,${n})?`, n, "Rise ÷ run.", "Subida ÷ avance."),
    (n) => eq(`y = ${n}x + 4. y-intercept?`, `y = ${n}x + 4. ¿Corte en y?`, 4, "It's b.", "Es b."),
    (n) => eq(`Slope through (0,1) and (2,${1 + 2 * n})?`, `¿Pendiente entre (0,1) y (2,${1 + 2 * n})?`, n, `${2 * n} ÷ 2.`, `${2 * n} ÷ 2.`),
    (n) => eq(`y = 3x − ${n}. y when x = ${n}?`, `y = 3x − ${n}. ¿y si x = ${n}?`, 2 * n, "Substitute.", "Sustituye."),
  ]),
  u("📐", l("Pythagorean theorem", "Teorema de Pitágoras"), l("In a right triangle a² + b² = c².", "En un triángulo rectángulo a² + b² = c²."), (n) => l(`Legs ${3 * n} and ${4 * n} → hypotenuse ${5 * n}.`, `Catetos ${3 * n} y ${4 * n} → hipotenusa ${5 * n}.`), [
    (n) => eq(`Legs ${3 * n}, ${4 * n}. Hypotenuse?`, `Catetos ${3 * n}, ${4 * n}. ¿Hipotenusa?`, 5 * n, "Scaled 3-4-5.", "3-4-5 escalado."),
    (n) => eq(`Legs 6, 8. Hypotenuse?`, `Catetos 6, 8. ¿Hipotenusa?`, 10, "36 + 64 = 100.", "36 + 64 = 100."),
    (n) => eq(`Hypotenuse ${5 * n}, leg ${3 * n}. Other leg?`, `Hipotenusa ${5 * n}, cateto ${3 * n}. ¿Otro cateto?`, 4 * n, "c² − a².", "c² − a²."),
    (n) => eq(`${n}² = ?`, `${n}² = ¿?`, n * n, "Multiply by itself.", "Multiplícalo por sí mismo."),
    (n) => eq(`√${n * n} = ?`, `√${n * n} = ¿?`, n, "Undo the square.", "Deshaz el cuadrado."),
  ]),
  u("🔬", l("Exponents and scientific notation", "Exponentes y notación científica"), l("10³ = 1000. Big numbers like 5,000,000 = 5 × 10⁶.", "10³ = 1000. Números grandes como 5 000 000 = 5 × 10⁶."), (n) => l(`2^${n} = ${2 ** n}.`, `2^${n} = ${2 ** n}.`), [
    (n) => eq(`2^${n} = ?`, `2^${n} = ¿?`, 2 ** n, "Repeated doubling.", "Duplicar repetido."),
    (n) => eq(`10^${n} has how many zeros?`, `¿Cuántos ceros tiene 10^${n}?`, n, "One zero per power.", "Un cero por potencia."),
    (n) => eq(`x² · x^${n} = x^?`, `x² · x^${n} = x^¿?`, n + 2, "Add exponents.", "Suma exponentes."),
    (n) => eq(`(x^${n})² = x^?`, `(x^${n})² = x^¿?`, 2 * n, "Multiply exponents.", "Multiplica exponentes."),
    (n) => eq(`${n} × 10² = ?`, `${n} × 10² = ¿?`, n * 100, "× 100.", "× 100."),
  ]),
];

const g9: Unit[] = [
  u("🧮", l("Solving linear equations", "Resolver ecuaciones lineales"), l("Keep both sides balanced. Collect x terms on one side.", "Mantén el equilibrio. Junta los términos con x en un lado."), (n) => l(`3x + 2 = x + ${2 * n + 2} → 2x = ${2 * n} → x = ${n}.`, `3x + 2 = x + ${2 * n + 2} → 2x = ${2 * n} → x = ${n}.`), [
    (n) => eq(`3x + 2 = x + ${2 * n + 2}. x?`, `3x + 2 = x + ${2 * n + 2}. ¿x?`, n, "Subtract x and 2.", "Resta x y 2."),
    (n) => eq(`2(x + 1) = ${2 * n + 2}. x?`, `2(x + 1) = ${2 * n + 2}. ¿x?`, n, "Divide by 2, subtract 1.", "Divide entre 2, resta 1."),
    (n) => eq(`5x − 3 = 2x + ${3 * n - 3}. x?`, `5x − 3 = 2x + ${3 * n - 3}. ¿x?`, n, "3x = 3n.", "3x = 3n."),
    (n) => eq(`x/4 = ${n}. x?`, `x/4 = ${n}. ¿x?`, 4 * n, "× 4.", "× 4."),
    (n) => eq(`A plan costs 10 + ${n}m. Total for m = 5?`, `Un plan cuesta 10 + ${n}m. ¿Total con m = 5?`, 10 + 5 * n, "Substitute.", "Sustituye."),
  ]),
  u("🔗", l("Systems of equations", "Sistemas de ecuaciones"), l("Two equations, two unknowns: find the point where both are true.", "Dos ecuaciones, dos incógnitas: busca el punto donde ambas se cumplen."), (n) => l(`x + y = ${n + 2}, x − y = ${n - 2} → x = ${n}, y = 2.`, `x + y = ${n + 2}, x − y = ${n - 2} → x = ${n}, y = 2.`), [
    (n) => eq(`x + y = ${n + 2}, x − y = ${n - 2}. x?`, `x + y = ${n + 2}, x − y = ${n - 2}. ¿x?`, n, "Add the equations.", "Suma las ecuaciones."),
    (n) => eq(`x + y = ${n + 2}, x − y = ${n - 2}. y?`, `x + y = ${n + 2}, x − y = ${n - 2}. ¿y?`, 2, "Subtract the equations.", "Resta las ecuaciones."),
    (n) => eq(`y = 2x, x + y = ${3 * n}. x?`, `y = 2x, x + y = ${3 * n}. ¿x?`, n, "Substitute: 3x = 3n.", "Sustituye: 3x = 3n."),
    (n) => eq(`y = x + 1, y = 2x − ${n - 1}. x?`, `y = x + 1, y = 2x − ${n - 1}. ¿x?`, n, "Set equal.", "Iguala."),
    (n) => eq(`a + b = 10, a = b + ${2 * (n % 5)}. a?`, `a + b = 10, a = b + ${2 * (n % 5)}. ¿a?`, 5 + (n % 5), "Substitute.", "Sustituye."),
  ]),
  u("📊", l("Data and statistics", "Datos y estadística"), l("Mean is the average; median is the middle; range is max − min.", "La media es el promedio; la mediana el centro; el rango máx − mín."), (n) => l(`Data ${n}, ${n + 2}, ${n + 4}: mean ${n + 2}.`, `Datos ${n}, ${n + 2}, ${n + 4}: media ${n + 2}.`), [
    (n) => eq(`Mean of ${n}, ${n + 2}, ${n + 4}?`, `¿Media de ${n}, ${n + 2}, ${n + 4}?`, n + 2, "Sum ÷ 3.", "Suma ÷ 3."),
    (n) => eq(`Median of 1, ${n}, ${n + 10}?`, `¿Mediana de 1, ${n}, ${n + 10}?`, n, "Middle value.", "Valor del centro."),
    (n) => eq(`Range of 2, ${n + 5}, 4?`, `¿Rango de 2, ${n + 5}, 4?`, n + 3, "Max − min.", "Máx − mín."),
    (n) => eq(`Mean of ${n} and ${n + 4}?`, `¿Media de ${n} y ${n + 4}?`, n + 2, "Halfway.", "A la mitad."),
    (n) => eq(`Four scores average ${n}. Total?`, `Cuatro notas promedian ${n}. ¿Total?`, 4 * n, "Mean × count.", "Media × cantidad."),
  ]),
];

const g10: Unit[] = [
  u("🔺", l("Similar triangles", "Triángulos semejantes"), l("Similar shapes have equal angles and proportional sides.", "Las figuras semejantes tienen ángulos iguales y lados proporcionales."), (n) => l(`Scale factor ${n}: side 3 becomes ${3 * n}.`, `Factor de escala ${n}: el lado 3 se vuelve ${3 * n}.`), [
    (n) => eq(`Scale ${n}, side 3 becomes?`, `Escala ${n}, ¿el lado 3 se vuelve?`, 3 * n, "Multiply.", "Multiplica."),
    (n) => eq(`Angles of a triangle sum to?`, `¿Suma de ángulos de un triángulo?`, 180, "Always 180°.", "Siempre 180°."),
    (n) => eq(`Two angles 90° and ${40 + n}°. Third?`, `Dos ángulos 90° y ${40 + n}°. ¿Tercero?`, 50 - n, "180 − the others.", "180 − los otros."),
    (n) => eq(`Sides 2 and 5; similar side 2 → ${2 * n}. 5 → ?`, `Lados 2 y 5; semejante 2 → ${2 * n}. ¿5 → ?`, 5 * n, `Factor ${n}.`, `Factor ${n}.`),
    (n) => eq(`Scale ${n}: area multiplies by?`, `Escala ${n}: ¿el área se multiplica por?`, n * n, "Square the factor.", "Eleva el factor al cuadrado."),
  ]),
  u("📉", l("Quadratics", "Cuadráticas"), l("x² − 5x + 6 = (x − 2)(x − 3), so roots are 2 and 3.", "x² − 5x + 6 = (x − 2)(x − 3), raíces 2 y 3."), (n) => l(`x² = ${n * n} → x = ±${n}.`, `x² = ${n * n} → x = ±${n}.`), [
    (n) => eq(`x² = ${n * n}, x > 0. x?`, `x² = ${n * n}, x > 0. ¿x?`, n, "Square root.", "Raíz cuadrada."),
    (n) => eq(`(x − ${n})(x − 1) = 0. Larger root?`, `(x − ${n})(x − 1) = 0. ¿Raíz mayor?`, n, "Each factor = 0.", "Cada factor = 0."),
    (n) => eq(`f(x) = x² + 1. f(${n})?`, `f(x) = x² + 1. ¿f(${n})?`, n * n + 1, "Substitute.", "Sustituye."),
    (n) => eq(`x² − ${2 * n}x + ${n * n} = 0. x?`, `x² − ${2 * n}x + ${n * n} = 0. ¿x?`, n, "(x − n)².", "(x − n)²."),
    (n) => eq(`Vertex x of y = (x − ${n})² + 2?`, `¿x del vértice de y = (x − ${n})² + 2?`, n, "Vertex form.", "Forma de vértice."),
  ]),
  u("📐", l("Trigonometry basics", "Trigonometría básica"), l("SOH-CAH-TOA: sin = opposite/hypotenuse, cos = adjacent/hypotenuse.", "SOH-CAH-TOA: sen = opuesto/hipotenusa, cos = adyacente/hipotenusa."), (n) => l(`Hypotenuse ${2 * n}, sin 30° = 1/2 → opposite ${n}.`, `Hipotenusa ${2 * n}, sen 30° = 1/2 → opuesto ${n}.`), [
    (n) => eq(`Hyp ${2 * n}, angle 30°. Opposite?`, `Hip ${2 * n}, ángulo 30°. ¿Opuesto?`, n, "sin 30° = 1/2.", "sen 30° = 1/2."),
    (n) => eq(`sin 90° = ?`, `sen 90° = ¿?`, 1, "Top of the unit circle.", "Arriba del círculo unitario."),
    (n) => eq(`cos 0° = ?`, `cos 0° = ¿?`, 1, "Start of the unit circle.", "Inicio del círculo unitario."),
    (n) => eq(`Opp ${n}, adj ${n}. tan?`, `Op ${n}, ady ${n}. ¿tan?`, 1, "opp ÷ adj.", "op ÷ ady."),
    (n) => eq(`Hyp ${2 * n}, angle 60°. Adjacent?`, `Hip ${2 * n}, ángulo 60°. ¿Adyacente?`, n, "cos 60° = 1/2.", "cos 60° = 1/2."),
  ]),
];

const g11: Unit[] = [
  u("🚀", l("Exponential growth", "Crecimiento exponencial"), l("Growth by the same factor each step: 2, 4, 8, 16…", "Crecer por el mismo factor cada paso: 2, 4, 8, 16…"), (n) => l(`Doubling ${n} times from 1 gives ${2 ** n}.`, `Duplicar ${n} veces desde 1 da ${2 ** n}.`), [
    (n) => eq(`1 doubled ${n} times?`, `¿1 duplicado ${n} veces?`, 2 ** n, `2^${n}.`, `2^${n}.`),
    (n) => eq(`100 coins grow 10% once. New amount?`, `100 monedas crecen 10% una vez. ¿Nuevo total?`, 110, "× 1.1.", "× 1.1."),
    (n) => eq(`3^${Math.min(n, 5)} = ?`, `3^${Math.min(n, 5)} = ¿?`, 3 ** Math.min(n, 5), "Repeated × 3.", "× 3 repetido."),
    (n) => eq(`log₂(${2 ** n}) = ?`, `log₂(${2 ** n}) = ¿?`, n, "Which power of 2?", "¿Qué potencia de 2?"),
    (n) => eq(`log₁₀(10^${n}) = ?`, `log₁₀(10^${n}) = ¿?`, n, "Count the zeros.", "Cuenta los ceros."),
  ]),
  u("🎲", l("Probability", "Probabilidad"), l("Probability = favorable outcomes ÷ total outcomes.", "Probabilidad = casos favorables ÷ casos totales."), (n) => l(`A bag has ${n} red and ${10 - n} blue marbles: P(red) = ${n}/10 = ${n * 10}%.`, `Una bolsa tiene ${n} canicas rojas y ${10 - n} azules: P(roja) = ${n}/10 = ${n * 10}%.`), [
    (n) => eq(`${n} red of 10. P(red) in %?`, `${n} rojas de 10. ¿P(roja) en %?`, n * 10, "× 10.", "× 10."),
    (n) => eq(`Outcomes of rolling one die?`, `¿Resultados al lanzar un dado?`, 6, "Faces 1–6.", "Caras 1–6."),
    (n) => eq(`Outcomes of flipping ${Math.min(n, 5)} coins?`, `¿Resultados al lanzar ${Math.min(n, 5)} monedas?`, 2 ** Math.min(n, 5), "2 per coin.", "2 por moneda."),
    (n0) => { const n = ((n0 - 1) % 9) + 1; return eq(`P(event) = ${n * 10}%. P(not) in %?`, `P(evento) = ${n * 10}%. ¿P(no) en %?`, 100 - n * 10, "100 − P.", "100 − P."); },
    (n) => eq(`Shirts ${n}, pants 3. Outfits?`, `Camisas ${n}, pantalones 3. ¿Conjuntos?`, 3 * n, "Multiply choices.", "Multiplica opciones."),
  ]),
  u("📊", l("Sequences and series", "Sucesiones y series"), l("Arithmetic sequences add the same amount; geometric multiply.", "Las aritméticas suman lo mismo; las geométricas multiplican."), (n) => l(`${n}, ${2 * n}, ${3 * n}… adds ${n} each step.`, `${n}, ${2 * n}, ${3 * n}… suma ${n} cada paso.`), [
    (n) => eq(`${n}, ${2 * n}, ${3 * n}, ? `, `${n}, ${2 * n}, ${3 * n}, ¿?`, 4 * n, `Add ${n}.`, `Suma ${n}.`),
    (n) => eq(`1, 3, 5… 10th term?`, `1, 3, 5… ¿10.º término?`, 19, "1 + 9 × 2.", "1 + 9 × 2."),
    (n) => eq(`Sum 1 + 2 + … + 10?`, `¿Suma 1 + 2 + … + 10?`, 55, "10 × 11 ÷ 2.", "10 × 11 ÷ 2."),
    (n) => eq(`2, 6, 18, ?`, `2, 6, 18, ¿?`, 54, "× 3.", "× 3."),
    (n) => eq(`a₁ = ${n}, d = 2. a₅?`, `a₁ = ${n}, d = 2. ¿a₅?`, n + 8, "a₁ + 4d.", "a₁ + 4d."),
  ]),
];

const g12: Unit[] = [
  u("💼", l("Financial math (fictional coins)", "Matemática financiera (monedas ficticias)"), l("Simple interest = principal × rate × time. Compound interest grows on itself.", "Interés simple = capital × tasa × tiempo. El compuesto crece sobre sí mismo."), (n) => l(`100 coins at 5% for ${n} years simple: ${5 * n} interest.`, `100 monedas al 5% por ${n} años simple: ${5 * n} de interés.`), [
    (n) => eq(`Simple interest on 100 at 5% for ${n} yrs?`, `¿Interés simple sobre 100 al 5% por ${n} años?`, 5 * n, "100 × 0.05 × t.", "100 × 0.05 × t."),
    (n) => eq(`Budget ${n * 100}, spend 30%. Left?`, `Presupuesto ${n * 100}, gastas 30%. ¿Queda?`, n * 70, "70% remains.", "Queda 70%."),
    (n) => eq(`Save ${n * 10} a week for 10 weeks?`, `¿Ahorrar ${n * 10} por semana 10 semanas?`, n * 100, "× 10.", "× 10."),
    (n) => eq(`200 doubles every ${n} years. After ${2 * n} years?`, `200 se duplica cada ${n} años. ¿Tras ${2 * n} años?`, 800, "Two doublings.", "Dos duplicaciones."),
    (n) => eq(`Price ${n * 20}, tax 10%. Total?`, `Precio ${n * 20}, impuesto 10%. ¿Total?`, n * 22, "× 1.1.", "× 1.1."),
  ]),
  u("∫", l("Intro to calculus: rates of change", "Introducción al cálculo: tasas de cambio"), l("The derivative measures how fast something changes. d/dx of xⁿ = n·xⁿ⁻¹.", "La derivada mide qué tan rápido cambia algo. d/dx de xⁿ = n·xⁿ⁻¹."), (n) => l(`d/dx of x² is 2x; at x = ${n}, slope ${2 * n}.`, `d/dx de x² es 2x; en x = ${n}, pendiente ${2 * n}.`), [
    (n) => eq(`Slope of x² at x = ${n}?`, `¿Pendiente de x² en x = ${n}?`, 2 * n, "2x.", "2x."),
    (n) => eq(`d/dx of ${n}x?`, `¿d/dx de ${n}x?`, n, "Constant slope.", "Pendiente constante."),
    (n) => eq(`d/dx of x³ at x = 1?`, `¿d/dx de x³ en x = 1?`, 3, "3x².", "3x²."),
    (n) => eq(`Average speed: ${n * 60} km in ${n} h?`, `¿Velocidad media: ${n * 60} km en ${n} h?`, 60, "Distance ÷ time.", "Distancia ÷ tiempo."),
    (n) => eq(`d/dx of 7?`, `¿d/dx de 7?`, 0, "Constants don't change.", "Las constantes no cambian."),
  ]),
  u("🧠", l("Logic and data reasoning", "Lógica y razonamiento con datos"), l("Check claims with evidence: sample size, averages, and percentages.", "Comprueba afirmaciones con evidencia: muestra, promedios y porcentajes."), (n) => l(`${n * 10} of 200 people said yes: ${n * 5}%.`, `${n * 10} de 200 personas dijeron sí: ${n * 5}%.`), [
    (n) => eq(`${n * 10} of 200 said yes. %?`, `${n * 10} de 200 dijeron sí. ¿%?`, n * 5, "÷ 2.", "÷ 2."),
    (n) => eq(`Price rises from 100 to ${100 + n * 10}. % increase?`, `Precio sube de 100 a ${100 + n * 10}. ¿% de aumento?`, n * 10, "Change ÷ original.", "Cambio ÷ original."),
    (n) => eq(`Survey of ${n * 50} people, 20% agree. How many?`, `Encuesta de ${n * 50}, 20% de acuerdo. ¿Cuántos?`, n * 10, "× 0.2.", "× 0.2."),
    (n) => eq(`Truth table: how many rows for ${Math.min(n, 4)} statements?`, `Tabla de verdad: ¿filas para ${Math.min(n, 4)} proposiciones?`, 2 ** Math.min(n, 4), "2ⁿ.", "2ⁿ."),
    (n) => eq(`Mean of 10, 20, ${30 + n * 3}?`, `¿Media de 10, 20, ${30 + n * 3}?`, 20 + n, "Sum ÷ 3.", "Suma ÷ 3."),
  ]),
];

const P = (grade: GradePlan["grade"], emoji: string, en: string, es: string, len: string, les: string, units: Unit[]): GradePlan => ({ grade, emoji, theme: l(en, es), themeLine: l(len, les), units });

export const UPPER_PLANS: GradePlan[] = [
  P("3", "🧩", "Puzzle Builders", "Constructores de Acertijos", "Multiplication, division, area and perimeter.", "Multiplicación, división, área y perímetro.", mix(g3, G3, EXTRA_ELEMENTARY, 0)),
  P("4", "🍕", "Fraction Kitchen", "Cocina de Fracciones", "Big multiplication, fractions and measurement.", "Multiplicación grande, fracciones y medidas.", mix(g4, G4, EXTRA_ELEMENTARY, 2)),
  P("5", "🏗️", "Young Engineers", "Jóvenes Ingenieros", "Decimals, volume and order of operations.", "Decimales, volumen y orden de operaciones.", mix(g5, G5, EXTRA_ELEMENTARY, 4)),
  P("6", "🛒", "Market Math", "Matemáticas del Mercado", "Ratios, percentages and first equations.", "Razones, porcentajes y primeras ecuaciones.", mix(g6, G6, EXTRA_MIDDLE, 0)),
  P("7", "🌡️", "Weather & Wheels", "Clima y Ruedas", "Integers, two-step equations and circles.", "Enteros, ecuaciones de dos pasos y círculos.", mix(g7, G7, EXTRA_MIDDLE, 2)),
  P("8", "🛰️", "Space Navigators", "Navegantes del Espacio", "Linear functions, Pythagoras and exponents.", "Funciones lineales, Pitágoras y exponentes.", mix(g8, G8, EXTRA_MIDDLE, 4)),
  P("9", "🔐", "Code Breakers", "Descifradores", "Equations, systems and statistics.", "Ecuaciones, sistemas y estadística.", mix(g9, G9, EXTRA_HIGH, 0)),
  P("10", "🏛️", "Architects", "Arquitectos", "Similarity, quadratics and trigonometry.", "Semejanza, cuadráticas y trigonometría.", mix(g10, G10, EXTRA_HIGH, 2)),
  P("11", "🚀", "Launch Lab", "Laboratorio de Lanzamiento", "Exponential growth, probability and sequences.", "Crecimiento exponencial, probabilidad y sucesiones.", mix(g11, G11, EXTRA_HIGH, 4)),
  P("12", "🎓", "Future Ready", "Listos para el Futuro", "Financial math, calculus ideas and data reasoning.", "Matemática financiera, cálculo y razonamiento con datos.", mix(g12, G12, EXTRA_HIGH, 6)),
];
