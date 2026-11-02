import type { GradePlan, Unit } from "./core";
import { l, mc, numQ, v } from "./core";

const blocks = (k: number) => "🧱".repeat(k);
const stars = (k: number) => "⭐".repeat(k);

/* ============ Kindergarten · Count & Play 🧱 ============ */

const kUnits: Unit[] = [
  {
    emoji: "🧱",
    skill: l("Counting blocks to 5", "Contar bloques hasta 5"),
    idea: l("Touch each block one time and say one number: 1, 2, 3, 4, 5. The last number you say tells how many blocks there are. Counting real blocks makes numbers feel alive!", "Toca cada bloque una vez y di un número: 1, 2, 3, 4, 5. El último número que dices indica cuántos bloques hay. ¡Contar bloques de verdad hace que los números cobren vida!"),
    example: (n) => { const a = Math.min(n, 5); return l(`Build a tower with ${blocks(a)} Touch each one and count slowly: 1, 2, 3${a >= 4 ? ", 4" : ""}${a === 5 ? ", 5" : ""}. The last number is ${a}, so there are ${a} blocks!`, `Construye una torre con ${blocks(a)} Toca cada uno y cuenta despacio: 1, 2, 3${a >= 4 ? ", 4" : ""}${a === 5 ? ", 5" : ""}. El último número es ${a}, ¡así que hay ${a} bloques!`); },
    make: (n) => { const a = Math.min(n, 5), b = Math.min(n + 2, 5); return [
      numQ(l(`How many blocks? ${blocks(a)}`, `¿Cuántos bloques? ${blocks(a)}`), a, n, l(`Touch each block once: one, two${a >= 3 ? ", three" : ""}${a >= 4 ? ", four" : ""}${a === 5 ? ", five" : ""}. There are ${a} blocks.`, `Toca cada bloque una vez: uno, dos${a >= 3 ? ", tres" : ""}${a >= 4 ? ", cuatro" : ""}${a === 5 ? ", cinco" : ""}. Hay ${a} bloques.`)),
      mc(l(`What number comes after ${a}?`, `¿Qué número viene después de ${a}?`), l(String(a + 1), String(a + 1)), [l(String(a - 1), String(a - 1)), l(String(a + 2), String(a + 2))], l(`Count on: ${a}, ${a + 1}.`, `Cuenta hacia adelante: ${a}, ${a + 1}.`), n + 1),
      mc(l(`Which row has MORE blocks?`, `¿Qué fila tiene MÁS bloques?`), l(`${blocks(b)} (the top row)`, `${blocks(b)} (la fila de arriba)`), [l(`${blocks(b - 1)} (the bottom row)`, `${blocks(b - 1)} (la fila de abajo)`), l("They are the same", "Son iguales")], l(`${b} is more than ${b - 1}.`, `${b} es más que ${b - 1}.`), n + 2),
      numQ(l(`Count the stars: ${stars(b)}`, `Cuenta las estrellas: ${stars(b)}`), b, n + 3, l(`One, two${b >= 3 ? ", three" : ""}${b >= 4 ? ", four" : ""}${b === 5 ? ", five" : ""} — ${b} stars.`, `Uno, dos${b >= 3 ? ", tres" : ""}${b >= 4 ? ", cuatro" : ""}${b === 5 ? ", cinco" : ""} — ${b} estrellas.`)),
      mc(l(`Fill the blank: 1, 2, ___, 4`, `Completa: 1, 2, ___, 4`), l("3", "3"), [l("5", "5"), l("1", "1")], l("Count in order: 1, 2, 3, 4.", "Cuenta en orden: 1, 2, 3, 4."), n + 4),
    ]; },
  },
  {
    emoji: "🔺",
    skill: l("Shape hunt", "Busca las formas"),
    idea: l("Shapes are everywhere! A circle is round like a ball, a square has 4 equal sides, and a triangle has 3 sides. Let's hunt for shapes all around us.", "¡Las formas están en todas partes! Un círculo es redondo como una pelota, un cuadrado tiene 4 lados iguales y un triángulo tiene 3 lados. Busquemos formas a nuestro alrededor."),
    example: (n) => l(`Look around: a wheel is a circle ⚪, a slice of pizza is a triangle 🔺, a window can be a square 🟥. A triangle has 3 sides — count them: 1, 2, 3! Can you find ${n} shapes near you?`, `Mira alrededor: una rueda es un círculo ⚪, una rebanada de pizza es un triángulo 🔺, una ventana puede ser un cuadrado 🟥. Un triángulo tiene 3 lados — ¡cuéntalos: 1, 2, 3! ¿Puedes encontrar ${n} formas cerca de ti?`),
    make: (n) => [
      mc(l("Which shape is ROUND?", "¿Qué forma es REDONDA?"), l("⚪ circle", "⚪ círculo"), [l("🔺 triangle", "🔺 triángulo"), l("🟥 square", "🟥 cuadrado")], l("A circle is round like a ball.", "Un círculo es redondo como una pelota."), n),
      numQ(l("How many sides does a triangle have?", "¿Cuántos lados tiene un triángulo?"), 3, n + 1, l("Count the sides: 1, 2, 3.", "Cuenta los lados: 1, 2, 3.")),
      numQ(l("How many corners does a square have?", "¿Cuántas esquinas tiene un cuadrado?"), 4, n + 2, l("A square has 4 corners, one on each side.", "Un cuadrado tiene 4 esquinas, una en cada lado.")),
      mc(l("Which one is NOT a shape?", "¿Cuál NO es una forma?"), l("🍌 banana", "🍌 plátano"), [l("🔴 circle", "🔴 círculo"), l("🔺 triangle", "🔺 triángulo")], l("A banana is a fruit, not a shape.", "Un plátano es una fruta, no una forma."), n + 3),
      mc(l("A ball is most like a…", "Una pelota se parece más a un…"), l("Sphere (a round shape)", "Esfera (una forma redonda)"), [l("Cube (a box shape)", "Cubo (una forma de caja)"), l("Flat square", "Cuadrado plano")], l("Balls are round all over, like spheres.", "Las pelotas son redondas por todos lados, como las esferas."), n + 4),
    ],
  },
  {
    emoji: "🎨",
    skill: l("Pattern party", "Fiesta de patrones"),
    idea: l("A pattern repeats over and over, like 🔴🔵🔴🔵. Our eyes and ears love patterns — in colors, sounds and movements. Find what repeats, then say what comes next!", "Un patrón se repite una y otra vez, como 🔴🔵🔴🔵. A nuestros ojos y oídos les encantan los patrones: en colores, sonidos y movimientos. ¡Descubre qué se repite y di qué sigue!"),
    example: (n) => l(`Clap, tap, clap, tap — that's a pattern! Here is a color pattern: 🔴🔵🔴🔵🔴 ___ . The colors take turns, so next comes 🔵. Patterns with ${n} parts or more can still repeat the same way.`, `Aplaude, toca, aplaude, toca — ¡eso es un patrón! Aquí hay un patrón de colores: 🔴🔵🔴🔵🔴 ___ . Los colores se turnan, así que sigue 🔵. Los patrones con ${n} partes o más se repiten igual.`),
    make: (n) => [
      mc(l("🔴🔵🔴🔵🔴 — what comes next?", "🔴🔵🔴🔵🔴 — ¿qué sigue?"), l("🔵", "🔵"), [l("🔴", "🔴"), l("🟩", "🟩")], l("The colors take turns: red, blue, red, blue.", "Los colores se turnan: rojo, azul, rojo, azul."), n),
      mc(l("🟥🟥🟨🟥🟥🟨🟥🟥 ___", "🟥🟥🟨🟥🟥🟨🟥🟥 ___"), l("🟨", "🟨"), [l("🟥", "🟥"), l("🟦", "🟦")], l("Two reds, one yellow, again and again.", "Dos rojos, un amarillo, una y otra vez."), n + 1),
      mc(l("🔔🔔🔕🔔🔔🔕🔔 — what comes next?", "🔔🔔🔕🔔🔔🔕🔔 — ¿qué sigue?"), l("🔔", "🔔"), [l("🔕", "🔕"), l("🎵", "🎵")], l("The pattern is bell, bell, quiet, then it repeats.", "El patrón es campana, campana, silencio, y se repite."), n + 2),
      mc(l("What is a pattern?", "¿Qué es un patrón?"), l("Something that repeats", "Algo que se repite"), [l("Something that is always big", "Algo que siempre es grande"), l("A very long line", "Una línea muy larga")], l("Patterns repeat in a way you can predict.", "Los patrones se repiten de forma que puedes predecir."), n + 3),
      mc(l(`Which is a pattern?`, `¿Cuál es un patrón?`), l("🐾🐾🦴🐾🐾🦴🐾🐾🦴", "🐾🐾🦴🐾🐾🦴🐾🐾🦴"), [l("🐾🦴🎈🐟🔺🚗", "🐾🦴🎈🐟🔺🚗"), l("🐾🐾🐾🐾🐾🐾", "🐾🐾🐾🐾🐾🐾")], l("The same part repeats, so you can guess what's next.", "La misma parte se repite, así que puedes adivinar lo que sigue."), n + 4),
    ],
  },
  {
    emoji: "🐭",
    skill: l("Big and small", "Grande y pequeño"),
    idea: l("We compare things all day: which cup holds more, which dog is taller. Big and small, long and short, heavy and light — comparing helps us describe the world.", "Comparamos cosas todo el día: qué vaso tiene más, qué perro es más alto. Grande y pequeño, largo y corto, pesado y ligero — comparar nos ayuda a describir el mundo."),
    example: (n) => l(`Hold up ${n} crayons in one hand and 1 crayon in the other. Which hand holds more? The hand with ${n} — that is a comparison! Now find two things near you and ask: which is bigger?`, `Sostén ${n} crayones en una mano y 1 crayón en la otra. ¿Qué mano tiene más? La de ${n} — ¡eso es comparar! Ahora busca dos cosas cerca de ti y pregúntate: ¿cuál es más grande?`),
    make: (n) => [
      mc(l("Which is BIGGER?", "¿Cuál es MÁS GRANDE?"), l("🐘 elephant", "🐘 elefante"), [l("🐭 mouse", "🐭 ratón"), l("They are the same", "Son iguales")], l("An elephant is much bigger than a mouse.", "Un elefante es mucho más grande que un ratón."), n),
      mc(l("Which is LONGER?", "¿Cuál es MÁS LARGO?"), l("🚂 train", "🚂 tren"), [l("🚗 car", "🚗 auto"), l("They are the same", "Son iguales")], l("A train is longer than a car.", "Un tren es más largo que un auto."), n + 1),
      mc(l("Which is HEAVIER?", "¿Cuál pesa MÁS?"), l("📚 a stack of books", "📚 una pila de libros"), [l("🪙 one coin", "🪙 una moneda"), l("They weigh the same", "Pesan lo mismo")], l("Many books together weigh more than one coin.", "Muchos libros juntos pesan más que una moneda."), n + 2),
      mc(l("Which holds MORE water?", "¿Cuál contiene MÁS agua?"), l("🪣 bucket", "🪣 balde"), [l("🥄 spoon", "🥄 cuchara"), l("They hold the same", "Contienen lo mismo")], l("A bucket is much bigger inside than a spoon.", "Un balde tiene mucho más espacio dentro que una cuchara."), n + 3),
      mc(l("Which is SMALLER?", "¿Cuál es MÁS PEQUEÑO?"), l("🐝 bee", "🐝 abeja"), [l("🐦 bird", "🐦 pájaro"), l("They are the same", "Son iguales")], l("A bee is smaller than a bird.", "Una abeja es más pequeña que un pájaro."), n + 4),
    ],
  },
  {
    emoji: "🧺",
    skill: l("Sort it out", "Clasifica y ordena"),
    idea: l("Sorting means putting things that belong together in one group. Socks with socks, blocks with blocks. When one thing does not match the group, we say it does not belong!", "Clasificar es poner juntos lo que va junto. Calcetines con calcetines, bloques con bloques. Cuando algo no coincide con el grupo, ¡decimos que no pertenece!"),
    example: (n) => l(`Clean-up time! Put ${n} red blocks in the red bin and the yellow blocks in the yellow bin. Every block has a home. If a banana shows up in the block bin, it does not belong — it goes to the fruit bowl!`, `¡Hora de guardar! Pon ${n} bloques rojos en la caja roja y los bloques amarillos en la caja amarilla. Cada bloque tiene su lugar. Si aparece un plátano en la caja de bloques, no pertenece — ¡va a la frutera!`),
    make: (n) => [
      mc(l("Which one does NOT belong? 🍎 🍌 🍇", "¿Cuál NO pertenece? 🍎 🍌 🍇"), l("🥕 carrot", "🥕 zanahoria"), [l("🍎 apple", "🍎 manzana"), l("🍌 banana", "🍌 plátano")], l("Apple, banana and grape are fruits; a carrot is a vegetable.", "Manzana, plátano y uva son frutas; la zanahoria es un vegetal."), n),
      mc(l("Which group has ALL animals?", "¿Qué grupo tiene SOLO animales?"), l("🐶 🐱 🐰", "🐶 🐱 🐰"), [l("🐶 🐱 🪑", "🐶 🐱 🪑"), l("🚗 🐱 🐰", "🚗 🐱 🐰")], l("A dog, cat and rabbit are all animals.", "Perro, gato y conejo son todos animales."), n + 1),
      mc(l("Which one is NOT a color?", "¿Cuál NO es un color?"), l("🚗 car", "🚗 auto"), [l("🔴 red", "🔴 rojo"), l("🔵 blue", "🔵 azul")], l("A car is a thing; red and blue are colors.", "Un auto es una cosa; el rojo y el azul son colores."), n + 2),
      mc(l("🧦 socks belong with…", "🧦 los calcetines van con…"), l("👟 shoes (clothes)", "👟 zapatos (ropa)"), [l("🔧 hammer (tools)", "🔧 martillo (herramientas)"), l("🍎 fruit", "🍎 fruta")], l("Socks and shoes are things you wear.", "Calcetines y zapatos son cosas que te pones."), n + 3),
      mc(l(`Sort ${n} toys: which bin do 🧸 teddy bears go in?`, `Clasifica ${n} juguetes: ¿en qué caja van los osos 🧸?`), l("The toy bin", "La caja de juguetes"), [l("The food bin", "La caja de comida"), l("The trash bin", "La basura")], l("Teddy bears are toys, so they go with the toys.", "Los osos son juguetes, así que van con los juguetes."), n + 4),
    ],
  },
  {
    emoji: "⚖️",
    skill: l("More or fewer", "Más o menos"),
    idea: l("Two groups can have more, fewer, or the same amount. Line them up side by side and compare — the longer line has more!", "Dos grupos pueden tener más, menos o la misma cantidad. Ponlos en fila uno al lado del otro y compara — ¡la fila más larga tiene más!"),
    example: (n) => { const a = n, b = n - 1; return l(`Line up ${stars(a)} and under it ${stars(b)}. Match them one-to-one. One star has no partner, so ${a} is more than ${b}. If both lines match exactly, the groups are equal!`, `Forma una fila con ${stars(a)} y debajo otra con ${stars(b)}. Emparéjalos uno a uno. Una estrella queda sin pareja, así que ${a} es más que ${b}. ¡Si ambas filas coinciden, los grupos son iguales!`); },
    make: (n) => { const a = n, b = n - 1; return [
      mc(l(`Which group has MORE? A: ${stars(a)}  B: ${stars(b)}`, `¿Qué grupo tiene MÁS? A: ${stars(a)}  B: ${stars(b)}`), l(`Group A`, `Grupo A`), [l("Group B", "Grupo B"), l("They are the same", "Son iguales")], l(`${a} is more than ${b}.`, `${a} es más que ${b}.`), n),
      mc(l(`Which group has FEWER? A: ${stars(b)}  B: ${stars(a)}`, `¿Qué grupo tiene MENOS? A: ${stars(b)}  B: ${stars(a)}`), l("Group A", "Grupo A"), [l("Group B", "Grupo B"), l("They are the same", "Son iguales")], l(`${b} is fewer than ${a}.`, `${b} es menos que ${a}.`), n + 1),
      numQ(l(`You have ${a} blocks. How many MORE do you need to have ${a + 1}?`, `Tienes ${a} bloques. ¿Cuántos MÁS necesitas para tener ${a + 1}?`), 1, n + 2, l(`Count on from ${a}: just 1 more.`, `Cuenta desde ${a}: solo 1 más.`)),
      mc(l(`Which number is FEWER than ${a}?`, `¿Qué número es MENOS que ${a}?`), l(String(a - 1), String(a - 1)), [l(String(a + 1), String(a + 1)), l(String(a), String(a))], l(`${a - 1} comes before ${a}, so it is fewer.`, `${a - 1} viene antes que ${a}, así que es menos.`), n + 3),
      mc(l(`Do ${a} and ${a} match?`, `¿${a} y ${a} coinciden?`), l("Yes, they are the same", "Sí, son iguales"), [l("No, one is more", "No, uno es más"), l("No, one is fewer", "No, uno es menos")], l(`Same number, same amount — they match!`, `Mismo número, misma cantidad — ¡coinciden!`), n + 4),
    ]; },
  },
  {
    emoji: "🔢",
    skill: l("Counting to ten", "Contar hasta diez"),
    idea: l("Now we can count all the way to 10! 1, 2, 3, 4, 5, 6, 7, 8, 9, 10. Every number is one more than the one before. Ten fingers make counting to 10 easy.", "¡Ahora podemos contar hasta 10! 1, 2, 3, 4, 5, 6, 7, 8, 9, 10. Cada número es uno más que el anterior. Diez dedos hacen fácil contar hasta 10."),
    example: (n) => { const a = Math.min(n + 1, 10); return l(`Hold up your fingers and count with me: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10! Now count ${a} toy cars: ${"🚗".repeat(a)} — that's ${a} cars. What comes next after ${a}? ${a + 1}!`, `Levanta los dedos y cuenta conmigo: ¡1, 2, 3, 4, 5, 6, 7, 8, 9, 10! Ahora cuenta ${a} carritos: ${"🚗".repeat(a)} — son ${a} carritos. ¿Qué sigue después de ${a}? ¡${a + 1}!`); },
    make: (n) => { const a = Math.min(n + 1, 9); return [
      numQ(l(`Count the cars: ${"🚗".repeat(a)}`, `Cuenta los carritos: ${"🚗".repeat(a)}`), a, n, l(`Count slowly: 1, 2, 3… there are ${a}.`, `Cuenta despacio: 1, 2, 3… hay ${a}.`)),
      numQ(l(`What comes after ${a}?`, `¿Qué viene después de ${a}?`), a + 1, n + 1, l(`Count on: ${a}, ${a + 1}.`, `Cuenta: ${a}, ${a + 1}.`)),
      numQ(l(`What comes before ${a + 1}?`, `¿Qué viene antes de ${a + 1}?`), a, n + 2, l(`Count backwards: ${a + 1}, ${a}.`, `Cuenta hacia atrás: ${a + 1}, ${a}.`)),
      numQ(l("How many fingers on two hands?", "¿Cuántos dedos hay en dos manos?"), 10, n + 3, l("5 fingers on each hand: 5 and 5 makes 10.", "5 dedos en cada mano: 5 y 5 hacen 10.")),
      mc(l("Fill the blank: 6, 7, ___, 9, 10", "Completa: 6, 7, ___, 9, 10"), l("8", "8"), [l("5", "5"), l("11", "11")], l("Count in order: 6, 7, 8, 9, 10.", "Cuenta en orden: 6, 7, 8, 9, 10."), n + 4),
    ]; },
  },
  {
    emoji: "📍",
    skill: l("Where is it?", "¿Dónde está?"),
    idea: l("Position words tell us where things are: above, below, inside, outside, first and last. These words help us find things and give directions.", "Las palabras de posición nos dicen dónde están las cosas: arriba, abajo, dentro, fuera, primero y último. Estas palabras nos ayudan a encontrar cosas y dar direcciones."),
    example: (n) => l(`Put ${n} blocks in a line. The one you placed first is FIRST and the one you placed last is LAST. Now put a toy INSIDE a box and take it OUT again. You just used position words!`, `Pon ${n} bloques en fila. El que pusiste primero es el PRIMERO y el que pusiste al final es el ÚLTIMO. Ahora pon un juguete DENTRO de una caja y sácalo. ¡Acabas de usar palabras de posición!`),
    make: (n) => [
      mc(l("A bird flies ABOVE the tree. Where is it?", "Un pájaro vuela ARRIBA del árbol. ¿Dónde está?"), l("Over the top of the tree", "Sobre la copa del árbol"), [l("Under the roots", "Bajo las raíces"), l("Inside the trunk", "Dentro del tronco")], l("Above means over the top.", "Arriba significa sobre la parte de arriba."), n),
      mc(l("A cat hides INSIDE a box. Where is it?", "Un gato se esconde DENTRO de una caja. ¿Dónde está?"), l("In the box", "En la caja"), [l("On top of the box", "Sobre la caja"), l("Next to the box", "Junto a la caja")], l("Inside means in the middle of it.", "Dentro significa en su interior."), n + 1),
      mc(l("You put on your shoes FIRST, then your coat. What went on first?", "Te pones los zapatos PRIMERO, luego el abrigo. ¿Qué te pusiste primero?"), l("Shoes", "Zapatos"), [l("Coat", "Abrigo"), l("Both together", "Los dos a la vez")], l("First means at the very beginning.", "Primero significa al comienzo."), n + 2),
      mc(l(`${n} friends stand in line. Who is LAST?`, `${n} amigos hacen fila. ¿Quién va al FINAL?`), l("The one at the end of the line", "El que está al final de la fila"), [l("The one at the front", "El que está al frente"), l("Everyone", "Todos")], l("Last means at the very end.", "Último significa al final."), n + 3),
      mc(l("Fish swim BELOW the boat. Where are they?", "Los peces nadan DEBAJO del bote. ¿Dónde están?"), l("Under the boat", "Debajo del bote"), [l("On top of the boat", "Sobre el bote"), l("Inside the boat", "Dentro del bote")], l("Below means under it.", "Debajo significa debajo."), n + 4),
    ],
  },
  {
    emoji: "📖",
    skill: l("Number stories", "Cuentas con historias"),
    idea: l("Numbers tell stories! When we put groups together we add. When we take some away we subtract. Little stories help us see what + and − really mean.", "¡Los números cuentan historias! Cuando juntamos grupos, sumamos. Cuando quitamos algunos, restamos. Las historias nos ayudan a ver qué significan + y −."),
    example: (n) => { const a = Math.min(n, 4); return l(`Story: You build a tower with ${a} blocks 🧱, then a friend gives you 1 more. Now you have ${a + 1}! Adding made the tower grow. New story: You have ${a + 1} crackers 🍪 and eat 1 — now ${a} are left. Taking one away is subtracting.`, `Historia: Construyes una torre con ${a} bloques 🧱, luego un amigo te da 1 más. ¡Ahora tienes ${a + 1}! Sumar hizo crecer la torre. Otra historia: Tienes ${a + 1} galletas 🍪 y te comes 1 — ahora quedan ${a}. Quitar una es restar.`); },
    make: (n) => { const a = Math.min(n, 4), b = a + 1; return [
      numQ(l(`You have ${a} blocks and get 1 more. How many now? ${blocks(a)}🧱`, `Tienes ${a} bloques y recibes 1 más. ¿Cuántos hay? ${blocks(a)}🧱`), b, n, l(`${a} and 1 more is ${b}.`, `${a} y 1 más es ${b}.`)),
      numQ(l(`You have ${b} cookies 🍪 and eat 1. How many are left?`, `Tienes ${b} galletas 🍪 y te comes 1. ¿Cuántas quedan?`), a, n + 1, l(`Eating one takes it away: ${b} − 1 = ${a}.`, `Comer una la quita: ${b} − 1 = ${a}.`)),
      numQ(l(`${a} birds 🐦 sit on a fence and ${a} more land. How many now?`, `${a} pájaros 🐦 están en una cerca y llegan ${a} más. ¿Cuántos hay?`), a + a, n + 2, l(`Put the groups together: ${a} + ${a} = ${a + a}.`, `Junta los grupos: ${a} + ${a} = ${a + a}.`)),
      numQ(l(`3 apples 🍎 and 2 apples 🍎 make how many?`, `3 manzanas 🍎 y 2 manzanas 🍎 ¿cuántas son?`), 5, n + 3, l("3 + 2 = 5 apples.", "3 + 2 = 5 manzanas.")),
      numQ(l(`5 balloons 🎈 and ${b} fly away. How many are left?`, `5 globos 🎈 y ${b} vuelan lejos. ¿Cuántos quedan?`), 5 - b, n + 4, l(`5 − ${b} = ${5 - b} balloons left.`, `5 − ${b} = quedan ${5 - b} globos.`)),
    ]; },
  },
];

/* ============ Grade 1 · Number Explorers 🔢 ============ */

const g1Units: Unit[] = [
  {
    emoji: "➕",
    skill: l("Adding within 10", "Sumar hasta 10"),
    idea: l("Adding joins two groups. Start with the first number and count on: 5 + 3 means start at 5, then 6, 7, 8. The + sign means 'put together'.", "Sumar une dos grupos. Empieza con el primer número y cuenta hacia adelante: 5 + 3 significa empezar en 5, luego 6, 7, 8. El signo + significa «juntar»."),
    example: (n) => { const a = n, b = Math.max(1, 10 - n); return l(`You have ${a} shells 🐚 and find ${b} more. Start at ${a} and count on ${b}: that's ${a + b} shells. 5 fingers + 5 fingers = 10 fingers, and ${a} + ${b} = ${a + b}.`, `Tienes ${a} conchas 🐚 y encuentras ${b} más. Empieza en ${a} y cuenta ${b} más: son ${a + b} conchas. 5 dedos + 5 dedos = 10 dedos, y ${a} + ${b} = ${a + b}.`); },
    make: (n) => { const a = n, b = Math.max(1, 10 - n); return [
      numQ(l(`${a} + ${b} = ?`, `${a} + ${b} = ¿?`), a + b, n, l(`Start at ${a} and count on ${b} more.`, `Empieza en ${a} y cuenta ${b} más.`)),
      numQ(l(`${a} + ${a} = ?`, `${a} + ${a} = ¿?`), a + a, n + 1, l(`Doubles: ${a} and ${a} more.`, `Dobles: ${a} y ${a} más.`)),
      numQ(l(`${a} + ___ = 10`, `${a} + ___ = 10`), 10 - a, n + 2, l(`How far from ${a} to 10? Count: ${10 - a}.`, `¿Cuánto falta de ${a} a 10? Cuenta: ${10 - a}.`)),
      numQ(l(`You pick ${a} apples 🍎 and pick ${b} more. How many apples?`, `Cosechas ${a} manzanas 🍎 y cosechas ${b} más. ¿Cuántas manzanas?`), a + b, n + 3, l(`Together: ${a} + ${b} = ${a + b}.`, `Juntas: ${a} + ${b} = ${a + b}.`)),
      mc(l(`Which shows ${a} + ${b}?`, `¿Cuál muestra ${a} + ${b}?`), l(`${a + b} in total`, `${a + b} en total`), [l(`${a + b + 1} in total`, `${a + b + 1} en total`), l(`${a + b - 1} in total`, `${a + b - 1} en total`)], l(`Join the groups: ${a + b}.`, `Une los grupos: ${a + b}.`), n + 4),
    ]; },
  },
  {
    emoji: "➖",
    skill: l("Subtracting within 10", "Restar hasta 10"),
    idea: l("Subtracting takes away. Start with the whole group and count back: 7 − 2 means 7, 6, 5. The − sign means 'take away'. You can also think: how far is it from 5 up to 7?", "Restar es quitar. Empieza con el grupo completo y cuenta hacia atrás: 7 − 2 significa 7, 6, 5. El signo − significa «quitar». También piensa: ¿cuánto hay de 5 a 7?"),
    example: (n) => { const a = n + 1, b = Math.max(1, n - 1); return l(`You bake ${a} cookies 🍪 and share ${b} with a friend. Count back ${b} from ${a}: ${a} − ${b} = ${a - b} cookies left. Subtraction undoes addition: ${a - b} + ${b} = ${a}.`, `Horneas ${a} galletas 🍪 y compartes ${b} con un amigo. Cuenta ${b} hacia atrás desde ${a}: ${a} − ${b} = ${a - b} galletas. La resta deshace la suma: ${a - b} + ${b} = ${a}.`); },
    make: (n0) => { const n = ((n0 - 1) % 8) + 1; const a = n + 1, b = Math.max(1, n - 1); return [
      numQ(l(`${a} − ${b} = ?`, `${a} − ${b} = ¿?`), a - b, n, l(`Count back ${b} from ${a}.`, `Cuenta ${b} hacia atrás desde ${a}.`)),
      numQ(l(`10 − ${a} = ?`, `10 − ${a} = ¿?`), 10 - a, n + 1, l(`From 10 count back ${a}.`, `Desde 10 cuenta ${a} hacia atrás.`)),
      numQ(l(`${a} − ___ = ${a - b}`, `${a} − ___ = ${a - b}`), b, n + 2, l(`What did we take away? ${b}.`, `¿Qué quitamos? ${b}.`)),
      numQ(l(`${a} balloons 🎈, ${b} fly away. How many left?`, `${a} globos 🎈, ${b} se van. ¿Cuántos quedan?`), a - b, n + 3, l(`${a} − ${b} = ${a - b} balloons.`, `${a} − ${b} = ${a - b} globos.`)),
      numQ(l(`${a - b} + ${b} = ?`, `${a - b} + ${b} = ¿?`), a, n + 4, l(`Adding back undoes taking away: ${a}.`, `Sumar de nuevo deshace la resta: ${a}.`)),
    ]; },
  },
  {
    emoji: "🎈",
    skill: l("Teen numbers", "Números del 11 al 19"),
    idea: l("Teen numbers are 10 and some more. 13 is 10 and 3 more. Ten is a friendly bundle — once you see the 10 inside, teen numbers are easy!", "Los números del 11 al 19 son 10 y un poco más. 13 es 10 y 3 más. El 10 es un paquete amigable: cuando ves el 10 adentro, ¡estos números son fáciles!"),
    example: (n) => { const t = 10 + Math.min(n, 9); return l(`Make ${t} with blocks: one full tower of 10 🧱 and ${t - 10} loose blocks. ${t} = 10 + ${t - 10}. Every teen number hides a 10 inside!`, `Forma ${t} con bloques: una torre completa de 10 🧱 y ${t - 10} bloques sueltos. ${t} = 10 + ${t - 10}. ¡Cada número del 11 al 19 esconde un 10 adentro!`); },
    make: (n) => { const t = 10 + Math.min(n, 9); return [
      numQ(l(`10 + ${Math.min(n, 9)} = ?`, `10 + ${Math.min(n, 9)} = ¿?`), t, n, l(`10 and ${t - 10} more is ${t}.`, `10 y ${t - 10} más es ${t}.`)),
      numQ(l(`${t} is 10 and how many more?`, `${t} es 10 y ¿cuántos más?`), t - 10, n + 1, l(`Take away the 10: ${t} − 10 = ${t - 10}.`, `Quita el 10: ${t} − 10 = ${t - 10}.`)),
      numQ(l(`${t} − 10 = ?`, `${t} − 10 = ¿?`), t - 10, n + 2, l(`Only the loose blocks stay: ${t - 10}.`, `Solo quedan los bloques sueltos: ${t - 10}.`)),
      mc(l("Which is a teen number?", "¿Cuál es un número del 11 al 19?"), l(String(t), String(t)), [l("9", "9"), l("20", "20")], l(`Teen numbers start at 11: like ${t}.`, `Estos números empiezan en 11: como ${t}.`), n + 3),
      numQ(l(`${t} + 1 = ?`, `${t} + 1 = ¿?`), t + 1, n + 4, l(`One more than ${t} is ${t + 1}.`, `Uno más que ${t} es ${t + 1}.`)),
    ]; },
  },
  {
    emoji: "⚖️",
    skill: l("Comparing numbers", "Comparar números"),
    idea: l("To compare numbers, look at how far they are on the number line. The number further right is greater. We say 'greater than' or 'less than' — and 'equal' when they match.", "Para comparar números, mira qué tan lejos están en la recta numérica. El número más a la derecha es mayor. Decimos «mayor que» o «menor que» — e «igual» cuando coinciden."),
    example: (n) => { const a = n, b = n + 2; return l(`On the number line, ${a} sits before ${b}, so ${a} is less than ${b} and ${b} is greater than ${a}. Imagine steps: the number you reach later in the count is always greater.`, `En la recta numérica, ${a} está antes que ${b}, así que ${a} es menor que ${b} y ${b} es mayor que ${a}. Imagina pasos: el número que llegas después al contar siempre es mayor.`); },
    make: (n) => { const a = n, b = n + 2; return [
      mc(l(`Which is GREATER: ${a} or ${b}?`, `¿Cuál es MAYOR: ${a} o ${b}?`), l(String(b), String(b)), [l(String(a), String(a)), l("They are equal", "Son iguales")], l(`${b} comes later when counting, so it is greater.`, `${b} viene después al contar, así que es mayor.`), n),
      mc(l(`Which is LESS: ${a} or ${b}?`, `¿Cuál es MENOR: ${a} o ${b}?`), l(String(a), String(a)), [l(String(b), String(b)), l("They are equal", "Son iguales")], l(`${a} comes first when counting.`, `${a} viene primero al contar.`), n + 1),
      mc(l(`True or false: ${b} is greater than ${a}.`, `Verdadero o falso: ${b} es mayor que ${a}.`), l("True", "Verdadero"), [l("False", "Falso")], l(`${b} is bigger, so it is true.`, `${b} es más grande, así que es verdadero.`), n + 2),
      numQ(l(`How many numbers are between ${a} and ${a + 2}? (not counting the ends)`, `¿Cuántos números hay entre ${a} y ${a + 2}? (sin contar los extremos)`), 1, n + 3, l(`Only ${a + 1} is in between.`, `Solo ${a + 1} está en medio.`)),
      mc(l(`Order from smallest to largest: ${b}, ${a}, ${a + 1}`, `Ordena de menor a mayor: ${b}, ${a}, ${a + 1}`), l(`${a}, ${a + 1}, ${b}`, `${a}, ${a + 1}, ${b}`), [l(`${b}, ${a + 1}, ${a}`, `${b}, ${a + 1}, ${a}`), l(`${a}, ${b}, ${a + 1}`, `${a}, ${b}, ${a + 1}`)], l(`Count up: ${a}, ${a + 1}, ${b}.`, `Cuenta hacia arriba: ${a}, ${a + 1}, ${b}.`), n + 4),
    ]; },
  },
  {
    emoji: "📏",
    skill: l("Measuring length", "Medir longitudes"),
    idea: l("We can measure with anything that is the same size: paper clips, cubes or steps. Line up the units with no gaps and no overlaps, then count them.", "Podemos medir con cualquier cosa del mismo tamaño: clips, cubos o pasos. Alinea las unidades sin huecos y sin encimar, y luego cuéntalas."),
    example: (n) => { const p = Math.min(n + 2, 9), e = Math.max(2, p - 3); return l(`A pencil 📏 is ${p} cubes long and an eraser is ${e} cubes long. Line the cubes up end to end and count. ${p} is more than ${e}, so the pencil is longer!`, `Un lápiz 📏 mide ${p} cubos y una goma mide ${e} cubos. Alinea los cubos de extremo a extremo y cuenta. ${p} es más que ${e}, ¡así que el lápiz es más largo!`); },
    make: (n) => { const p = Math.min(n + 2, 9), e = Math.max(2, p - 3); return [
      numQ(l(`A pencil is ${p} cubes long. An eraser is ${e} cubes. How much longer is the pencil?`, `Un lápiz mide ${p} cubos. Una goma mide ${e} cubos. ¿Cuánto más largo es el lápiz?`), p - e, n, l(`${p} − ${e} = ${p - e} cubes longer.`, `${p} − ${e} = ${p - e} cubos más largo.`)),
      mc(l("Which unit is longer: a paper clip or a pencil?", "¿Qué unidad es más larga: un clip o un lápiz?"), l("Pencil", "Lápiz"), [l("Paper clip", "Clip"), l("They are the same", "Son iguales")], l("A longer unit means fewer of them are needed.", "Una unidad más larga necesita menos repeticiones."), n + 1),
      numQ(l(`A book is ${e} cubes tall and you stack ${e} books. How many cubes tall is the stack?`, `Un libro mide ${e} cubos y apilas ${e} libros. ¿Cuántos cubos mide la pila?`), e * e, n + 2, l(`${e} + ${e} = ${e * e} cubes.`, `${e} + ${e} = ${e * e} cubos.`), [e * e + e]),
      mc(l("Measuring with cubes works best when…", "Medir con cubos funciona mejor cuando…"), l("The cubes are all the same size, with no gaps", "Los cubos son del mismo tamaño y sin huecos"), [l("The cubes are different sizes", "Los cubos son de distintos tamaños"), l("You leave gaps between cubes", "Dejas huecos entre cubos")], l("Same-size units, lined up neatly, give a fair measure.", "Unidades iguales y alineadas dan una medida justa."), n + 3),
      numQ(l(`A ribbon is ${p} clips long and another is ${e} clips. Together how many clips?`, `Una cinta mide ${p} clips y otra ${e}. ¿Cuántos clips en total?`), p + e, n + 4, l(`${p} + ${e} = ${p + e} clips.`, `${p} + ${e} = ${p + e} clips.`)),
    ]; },
  },
  {
    emoji: "🕐",
    skill: l("Time to the hour", "La hora en punto"),
    idea: l("A clock has two hands. The short hand points to the hour, and the long hand counts the minutes. When the long hand points straight up at 12, we say 'o'clock'.", "Un reloj tiene dos manecillas. La corta señala la hora y la larga cuenta los minutos. Cuando la larga apunta al 12, decimos «en punto»."),
    example: (n) => l(`When the short hand points to ${Math.min(n + 2, 12)} and the long hand points to 12, it is ${Math.min(n + 2, 12)} o'clock — time for a snack or a story! Every hour, the short hand moves to the next number.`, `Cuando la manecilla corta apunta a ${Math.min(n + 2, 12)} y la larga al 12, son las ${Math.min(n + 2, 12)} en punto — ¡hora de un snack o un cuento! Cada hora, la corta pasa al número siguiente.`),
    make: (n) => { const h = Math.min(n + 2, 12); return [
      numQ(l(`The long hand points to 12 and the short hand to ${h}. What time is it?`, `La larga apunta al 12 y la corta al ${h}. ¿Qué hora es?`), h, n, l(`It is ${h} o'clock.`, `Son las ${h} en punto.`)),
      numQ(l(`It is ${h} o'clock. What time comes next?`, `Son las ${h} en punto. ¿Qué hora sigue?`), h === 12 ? 1 : h + 1, n + 1, l(`The next hour after ${h} is ${h === 12 ? 1 : h + 1}.`, `La hora después de las ${h} es ${h === 12 ? 1 : h + 1}.`)),
      numQ(l("How many minutes are in one hour?", "¿Cuántos minutos hay en una hora?"), 60, n + 2, l("The long hand makes one full lap in 60 minutes.", "La manecilla larga da una vuelta completa en 60 minutos.")),
      numQ(l("How many hours are in one day?", "¿Cuántas horas hay en un día?"), 24, n + 3, l("A day and night together have 24 hours.", "Un día y una noche juntos tienen 24 horas.")),
      mc(l("Which takes about one hour?", "¿Qué toma alrededor de una hora?"), l("A car ride to grandma's house", "Un viaje en auto a la casa de la abuela"), [l("A big yawn", "Un bostezo grande"), l("Blinking your eyes", "Parpadear")], l("An hour is long — like a ride or a TV show.", "Una hora es larga — como un viaje o un programa."), n + 4),
    ]; },
  },
  {
    emoji: "🔷",
    skill: l("Halves and fourths", "Mitades y cuartos"),
    idea: l("Splitting a shape into equal parts is called making fractions. Two equal parts are halves. Four equal parts are fourths. The parts must be exactly equal!", "Dividir una forma en partes iguales se llama hacer fracciones. Dos partes iguales son mitades. Cuatro partes iguales son cuartos. ¡Las partes deben ser exactamente iguales!"),
    example: (n) => l(`Share a pizza 🍕 with ${n} friends? Not so fast — first cut it into equal slices. Cut it into 2 equal parts and each part is one half. Cut it into 4 equal parts and each part is one fourth.`, `¿Compartes una pizza 🍕 con ${n} amigos? Espera — primero córtala en partes iguales. Córtala en 2 partes iguales y cada parte es una mitad. Córtala en 4 partes iguales y cada parte es un cuarto.`),
    make: (n) => [
      numQ(l("How many halves make one whole?", "¿Cuántas mitades hacen un entero?"), 2, n, l("Two equal parts joined together make a whole.", "Dos partes iguales juntas hacen un entero.")),
      numQ(l("How many fourths make one whole?", "¿Cuántos cuartos hacen un entero?"), 4, n + 1, l("Four equal quarters fill the whole shape.", "Cuatro cuartos iguales llenan la forma entera.")),
      mc(l("A fair share means…", "Una parte justa significa…"), l("Everyone gets an equal part", "Todos reciben una parte igual"), [l("One person gets more", "Una persona recibe más"), l("Nobody gets any", "Nadie recibe")], l("Fair sharing gives equal parts.", "Compartir en partes iguales da partes iguales."), n + 2),
      numQ(l(`You cut a sandwich into ${n > 2 ? 4 : 2} equal pieces and eat 1. What part did you eat?`, `Cortas un sándwich en ${n > 2 ? 4 : 2} partes iguales y te comes 1. ¿Qué parte comiste?`), n > 2 ? 4 : 2, n + 3, l(n > 2 ? "One of 4 equal parts is one fourth." : "One of 2 equal parts is one half.", n > 2 ? "Una de 4 partes iguales es un cuarto." : "Una de 2 partes iguales es una mitad.")),
      mc(l("Which cut makes halves?", "¿Qué corte hace mitades?"), l("One straight cut through the middle", "Un corte recto por la mitad"), [l("Two random cuts", "Dos cortes al azar"), l("Three tiny pieces", "Tres pedacitos")], l("One cut through the middle makes 2 equal parts.", "Un corte por la mitad hace 2 partes iguales."), n + 4),
    ],
  },
  {
    emoji: "📖",
    skill: l("Story problems", "Problemas con historias"),
    idea: l("Real problems hide inside stories! Read carefully, find the numbers, and decide: are we putting together (add) or taking away (subtract)? Draw it if it helps.", "¡Los problemas reales se esconden en historias! Lee con atención, encuentra los números y decide: ¿juntamos (sumar) o quitamos (restar)? Dibújalo si te ayuda."),
    example: (n) => { const a = n + 2, b = Math.min(n, a - 1); return l(`Story: ${a} ducks 🦆 swim in a pond and ${b} more join them. Putting together means adding: ${a} + ${b} = ${a + b} ducks. If instead ${b} fly away, we subtract: ${a} − ${b} = ${a - b} ducks stay.`, `Historia: ${a} patos 🦆 nadan en un estanque y llegan ${b} más. Juntar significa sumar: ${a} + ${b} = ${a + b} patos. Si en cambio ${b} vuelan lejos, restamos: ${a} − ${b} = ${a - b} patos se quedan.`); },
    make: (n) => { const a = n + 2, b = Math.min(n, a - 1); return [
      numQ(l(`${a} ducks and ${b} more join. How many now?`, `${a} patos y llegan ${b} más. ¿Cuántos hay?`), a + b, n, l(`Add: ${a} + ${b} = ${a + b}.`, `Suma: ${a} + ${b} = ${a + b}.`)),
      numQ(l(`${a} ducks and ${b} fly away. How many stay?`, `${a} patos y ${b} vuelan lejos. ¿Cuántos quedan?`), a - b, n + 1, l(`Subtract: ${a} − ${b} = ${a - b}.`, `Resta: ${a} − ${b} = ${a - b}.`)),
      numQ(l(`You have ${a} stickers ⭐ and get ${b} more for good work. How many stickers?`, `Tienes ${a} calcomanías ⭐ y recibes ${b} más por tu buen trabajo. ¿Cuántas calcomanías?`), a + b, n + 2, l(`Together: ${a} + ${b} = ${a + b}.`, `Juntas: ${a} + ${b} = ${a + b}.`)),
      numQ(l(`A bus has ${a} seats. ${b} kids sit down. How many seats are still empty?`, `Un bus tiene ${a} asientos. ${b} niños se sientan. ¿Cuántos asientos quedan vacíos?`), a - b, n + 3, l(`${a} − ${b} = ${a - b} empty seats.`, `${a} − ${b} = ${a - b} asientos vacíos.`)),
      numQ(l(`${a} + ${b} − ${b} = ?`, `${a} + ${b} − ${b} = ¿?`), a, n + 4, l(`Adding then taking away the same amount brings you back to ${a}.`, `Sumar y luego quitar lo mismo te regresa a ${a}.`)),
    ]; },
  },
  {
    emoji: "🪜",
    skill: l("Skip counting", "Contar de 2 en 2, 5 en 5 y 10 en 10"),
    idea: l("Skip counting is counting in jumps: 2, 4, 6… or 5, 10, 15… It is a fast way to count many things, and it gets you ready for multiplication.", "Contar con saltos es contar en brincos: 2, 4, 6… o 5, 10, 15… Es una forma rápida de contar muchas cosas y te prepara para la multiplicación."),
    example: (n) => l(`Count by 2s with your steps: 2, 4, 6, 8, 10! Each jump skips one number. Counting by 5s: 5, 10, 15, 20. Counting by 10s: 10, 20, 30. With ${n} jumps of 10 you reach ${n * 10}!`, `Cuenta de 2 en 2 con tus pasos: ¡2, 4, 6, 8, 10! Cada brinco se salta un número. De 5 en 5: 5, 10, 15, 20. De 10 en 10: 10, 20, 30. ¡Con ${n} saltos de 10 llegas a ${n * 10}!`),
    make: (n) => { const k = Math.min(n, 5); return [
      mc(l("2, 4, 6, 8, ___", "2, 4, 6, 8, ___"), l("10", "10"), [l("9", "9"), l("7", "7")], l("Skip counting by 2s: next is 10.", "Contando de 2 en 2: sigue 10."), n),
      mc(l("5, 10, 15, 20, ___", "5, 10, 15, 20, ___"), l("25", "25"), [l("30", "30"), l("21", "21")], l("Add 5 more each time.", "Suma 5 cada vez."), n + 1),
      numQ(l(`Count by 10s: how much is ${k} jumps of 10?`, `De 10 en 10: ¿cuánto son ${k} saltos de 10?`), k * 10, n + 2, l(`${k} jumps of 10 = ${k * 10}.`, `${k} saltos de 10 = ${k * 10}.`)),
      mc(l("Is 7 even or odd?", "¿El 7 es par o impar?"), l("Odd", "Impar"), [l("Even", "Par")], l("7 cannot be split into two equal teams, so it is odd.", "El 7 no se puede repartir en dos equipos iguales, así que es impar."), n + 3),
      mc(l("Which number is EVEN?", "¿Qué número es PAR?"), l(String(k * 2), String(k * 2)), [l(String(k * 2 + 1), String(k * 2 + 1)), l(String(k * 2 + 3), String(k * 2 + 3))], l(`${k * 2} makes two equal teams, so it is even.`, `${k * 2} forma dos equipos iguales, así que es par.`), n + 4),
    ]; },
  },
];

/* ============ Grade 2 · Place Value Detectives 🔍 ============ */

const g2Units: Unit[] = [
  {
    emoji: "🏗️",
    skill: l("Tens and ones", "Decenas y unidades"),
    idea: l("Ten ones bundle into one ten. In a two-digit number, the left digit counts tens and the right digit counts ones. Knowing the parts of a number helps you work with big numbers.", "Diez unidades forman una decena. En un número de dos cifras, la cifra izquierda cuenta decenas y la derecha cuenta unidades. Conocer las partes de un número te ayuda con números grandes."),
    example: (n) => { const t = Math.min(n, 9), o = (n * 3) % 10; return l(`The number ${t * 10 + o} has ${t} tens and ${o} ones: ${t} towers of 10 🧱 plus ${o} loose blocks. ${t * 10} + ${o} = ${t * 10 + o}.`, `El número ${t * 10 + o} tiene ${t} decenas y ${o} unidades: ${t} torres de 10 🧱 más ${o} bloques sueltos. ${t * 10} + ${o} = ${t * 10 + o}.`); },
    make: (n) => { const t = Math.min(n, 9), o = (n * 3) % 10; return [
      numQ(l(`How many tens are in ${t * 10 + o}?`, `¿Cuántas decenas hay en ${t * 10 + o}?`), t, n, l(`The left digit ${t} counts the tens.`, `La cifra izquierda ${t} cuenta las decenas.`)),
      numQ(l(`${t} tens and ${o} ones make what number?`, `${t} decenas y ${o} unidades forman qué número?`), t * 10 + o, n + 1, l(`${t * 10} + ${o} = ${t * 10 + o}.`, `${t * 10} + ${o} = ${t * 10 + o}.`)),
      numQ(l(`How many ones are left over in ${t * 10 + o}?`, `¿Cuántas unidades sueltas hay en ${t * 10 + o}?`), o, n + 2, l(`The right digit ${o} counts the ones.`, `La cifra derecha ${o} cuenta las unidades.`)),
      numQ(l(`${t * 10 + o} + 10 = ?`, `${t * 10 + o} + 10 = ¿?`), t * 10 + o + 10, n + 3, l(`Adding one more ten: ${t + 1} tens.`, `Sumar una decena más: ${t + 1} decenas.`)),
      numQ(l(`${t * 10 + o} − 10 = ?`, `${t * 10 + o} − 10 = ¿?`), t * 10 + o - 10, n + 4, l(`Taking one ten away: ${t - 1} tens.`, `Quitar una decena: ${t - 1} decenas.`)),
    ]; },
  },
  {
    emoji: "➕",
    skill: l("Adding two-digit numbers", "Sumar números de dos cifras"),
    idea: l("Add tens with tens and ones with ones. 34 + 12 means 3 tens + 1 ten and 4 ones + 2 ones. If the ones make 10 or more, bundle them into an extra ten.", "Suma decenas con decenas y unidades con unidades. 34 + 12 significa 3 decenas + 1 decena y 4 unidades + 2 unidades. Si las unidades llegan a 10 o más, forma una decena extra."),
    example: (n) => { const x = 20 + n * 3, y = 10 + n; return l(`${x} + ${y}: add the tens (${Math.floor(x / 10)} + ${Math.floor(y / 10)} = ${Math.floor(x / 10) + Math.floor(y / 10)} tens) and the ones (${x % 10} + ${y % 10} = ${(x % 10) + (y % 10)} ones). That makes ${x + y} in all.`, `${x} + ${y}: suma las decenas (${Math.floor(x / 10)} + ${Math.floor(y / 10)} = ${Math.floor(x / 10) + Math.floor(y / 10)} decenas) y las unidades (${x % 10} + ${y % 10} = ${(x % 10) + (y % 10)} unidades). Eso hace ${x + y} en total.`); },
    make: (n) => { const x = 20 + n * 3, y = 10 + n; return [
      numQ(l(`${x} + ${y} = ?`, `${x} + ${y} = ¿?`), x + y, n, l(`Add tens, then ones: ${x} + ${y} = ${x + y}.`, `Suma decenas, luego unidades: ${x} + ${y} = ${x + y}.`)),
      numQ(l(`${x} + 10 = ?`, `${x} + 10 = ¿?`), x + 10, n + 1, l(`One more ten: ${x + 10}.`, `Una decena más: ${x + 10}.`)),
      numQ(l(`${x % 10} + ${y % 10} = ? (the ones)`, `${x % 10} + ${y % 10} = ¿? (las unidades)`), (x % 10) + (y % 10), n + 2, l(`Ones first: ${(x % 10) + (y % 10)}.`, `Primero las unidades: ${(x % 10) + (y % 10)}.`)),
      numQ(l(`A class reads ${x} pages and then ${y} more. Total pages?`, `Una clase lee ${x} páginas y luego ${y} más. ¿Total de páginas?`), x + y, n + 3, l(`${x} + ${y} = ${x + y} pages.`, `${x} + ${y} = ${x + y} páginas.`)),
      numQ(l(`${x} + ${y} + 5 = ?`, `${x} + ${y} + 5 = ¿?`), x + y + 5, n + 4, l(`First ${x + y}, then 5 more: ${x + y + 5}.`, `Primero ${x + y}, luego 5 más: ${x + y + 5}.`)),
    ]; },
  },
  {
    emoji: "➖",
    skill: l("Subtracting two-digit numbers", "Restar números de dos cifras"),
    idea: l("Subtract tens from tens and ones from ones. If there are not enough ones, unbundle a ten into 10 ones first. Checking with addition keeps you honest.", "Resta decenas a decenas y unidades a unidades. Si no hay unidades suficientes, desarma una decena en 10 unidades primero. Comprobar con la suma te mantiene honesto."),
    example: (n) => { const x = 30 + n * 3, y = n + 5; return l(`${x} − ${y}: ${Math.floor(x / 10)} tens take away ${Math.floor(y / 10)} tens leaves ${Math.floor(x / 10) - Math.floor(y / 10)} tens, and ${x % 10} ones take away ${y % 10} leaves ${(x % 10) - (y % 10)}. So the answer is ${x - y}. Check: ${x - y} + ${y} = ${x}. ✓`, `${x} − ${y}: ${Math.floor(x / 10)} decenas menos ${Math.floor(y / 10)} decenas dejan ${Math.floor(x / 10) - Math.floor(y / 10)} decenas, y ${x % 10} unidades menos ${y % 10} dejan ${(x % 10) - (y % 10)}. La respuesta es ${x - y}. Comprueba: ${x - y} + ${y} = ${x}. ✓`); },
    make: (n) => { const x = 30 + n * 3, y = n + 5; return [
      numQ(l(`${x} − ${y} = ?`, `${x} − ${y} = ¿?`), x - y, n, l(`Subtract tens and ones: ${x} − ${y} = ${x - y}.`, `Resta decenas y unidades: ${x} − ${y} = ${x - y}.`)),
      numQ(l(`${x} − 10 = ?`, `${x} − 10 = ¿?`), x - 10, n + 1, l(`One less ten: ${x - 10}.`, `Una decena menos: ${x - 10}.`)),
      numQ(l(`${x} − ${x - y} = ?`, `${x} − ${x - y} = ¿?`), y, n + 2, l(`The missing part is ${y}.`, `La parte que falta es ${y}.`)),
      numQ(l(`You save ${x} coins 🪙 and spend ${y}. How many left?`, `Ahorras ${x} monedas 🪙 y gastas ${y}. ¿Cuántas quedan?`), x - y, n + 3, l(`${x} − ${y} = ${x - y} coins.`, `${x} − ${y} = ${x - y} monedas.`)),
      numQ(l(`${x} − ${y} + ${y} = ?`, `${x} − ${y} + ${y} = ¿?`), x, n + 4, l(`Take away, then put back: back to ${x}.`, `Quita y devuelve: de vuelta a ${x}.`)),
    ]; },
  },
  {
    emoji: "🪙",
    skill: l("Coins and counts", "Monedas y valores"),
    idea: l("Coins have different values: a nickel is 5, a dime is 10, a quarter is 25. Count coins by starting with the biggest value, then add the rest. (All money here is pretend!)", "Las monedas tienen distintos valores: un quinto vale 5, un décimo vale 10, un cuarto vale 25. Cuenta monedas empezando por el valor más grande, luego suma el resto. (¡Todo el dinero aquí es de juego!)"),
    example: (n) => l(`You have ${n} dimes and ${Math.min(n, 3)} nickels. Count the dimes first by 10s: ${n * 10}. Then add nickels by 5s: ${n * 10 + Math.min(n, 3) * 5} in all! Counting the biggest coins first keeps it easy.`, `Tienes ${n} monedas de 10 y ${Math.min(n, 3)} de 5. Cuenta las de 10 primero: ${n * 10}. Luego suma las de 5: ¡${n * 10 + Math.min(n, 3) * 5} en total! Contar primero las monedas más valiosas lo hace fácil.`),
    make: (n) => { const d = Math.min(n, 8); return [
      numQ(l(`${d} dimes = how many cents?`, `${d} monedas de 10 = ¿cuántos centavos?`), d * 10, n, l(`Each dime is 10: ${d} × 10 = ${d * 10}.`, `Cada moneda de 10 vale 10: ${d} × 10 = ${d * 10}.`)),
      numQ(l("A quarter plus a nickel = how many cents?", "Un cuarto más un quinto = ¿cuántos centavos?"), 30, n + 1, l("25 + 5 = 30.", "25 + 5 = 30.")),
      numQ(l("How many nickels make 20 cents?", "¿Cuántas monedas de 5 hacen 20 centavos?"), 4, n + 2, l("5, 10, 15, 20 — four nickels.", "5, 10, 15, 20 — cuatro monedas.")),
      mc(l("Which coin is worth the MOST?", "¿Qué moneda vale MÁS?"), l("Quarter (25)", "Cuarto (25)"), [l("Dime (10)", "Moneda de 10 (10)"), l("Nickel (5)", "Moneda de 5 (5)")], l("25 is more than 10 and 5.", "25 es más que 10 y 5."), n + 3),
      numQ(l(`${d} dimes and 1 quarter = how many cents?`, `${d} monedas de 10 y 1 cuarto = ¿cuántos centavos?`), d * 10 + 25, n + 4, l(`${d * 10} + 25 = ${d * 10 + 25}.`, `${d * 10} + 25 = ${d * 10 + 25}.`)),
    ]; },
  },
  {
    emoji: "🕐",
    skill: l("Time to five minutes", "La hora cada cinco minutos"),
    idea: l("The numbers on a clock are 5 minutes apart. When the long hand points to 3, it is 15 minutes past. Quarter past, half past, quarter to — the clock has its own words!", "Los números del reloj están separados por 5 minutos. Cuando la manecilla larga apunta al 3, pasan 15 minutos. Y cuarto, y media, y cuarto — ¡el reloj tiene sus propias palabras!"),
    example: (n) => l(`At ${Math.min(n, 9)}:15 we say "quarter past ${Math.min(n, 9)}". The long hand points to 3 because 3 × 5 = 15 minutes. At ${Math.min(n, 9)}:30 the long hand points to 6 — half past! At ${Math.min(n, 9)}:45 it points to 9, quarter TO the next hour.`, `A las ${Math.min(n, 9)}:15 decimos «y cuarto». La manecilla larga apunta al 3 porque 3 × 5 = 15 minutos. A las ${Math.min(n, 9)}:30 apunta al 6 — ¡y media! A las ${Math.min(n, 9)}:45 apunta al 9, y cuarto PARA la hora siguiente.`),
    make: (n) => { const h = Math.min(n, 9); return [
      numQ(l(`The long hand points to 3. How many minutes past the hour?`, `La manecilla larga apunta al 3. ¿Cuántos minutos pasaron?`), 15, n, l("3 × 5 = 15 minutes.", "3 × 5 = 15 minutos.")),
      numQ(l(`The long hand points to 6. How many minutes past?`, `La manecilla larga apunta al 6. ¿Cuántos minutos pasaron?`), 30, n + 1, l("6 × 5 = 30 minutes — half past.", "6 × 5 = 30 minutos — y media.")),
      numQ(l(`${h}:15 + 30 minutes = what time?`, `${h}:15 + 30 minutos = ¿qué hora?`), h * 100 + 45, n + 2, l(`15 + 30 = 45 minutes past ${h}.`, `15 + 30 = 45 minutos después de las ${h}.`), [h * 100 + 40, h * 100 + 35]),
      numQ(l("How many minutes in a quarter of an hour?", "¿Cuántos minutos hay en un cuarto de hora?"), 15, n + 3, l("60 ÷ 4 = 15 minutes.", "60 ÷ 4 = 15 minutos.")),
      numQ(l(`School starts at ${h}:00 and ends at ${h}:00 six hours later... how many hours is the school day? (fictional!)`, `La escuela empieza a las ${h}:00 y termina a las ${h}:00 seis horas después… ¿cuántas horas dura el día escolar? (¡ficticio!)`), 6, n + 4, l("From start to end: 6 hours.", "Del inicio al final: 6 horas.")),
    ]; },
  },
  {
    emoji: "📏",
    skill: l("Measuring with units", "Medir con unidades"),
    idea: l("Now we measure with real units: centimeters and meters. A centimeter is about as wide as your fingertip; a meter is a long giant step. Choose the unit that fits the object.", "Ahora medimos con unidades reales: centímetros y metros. Un centímetro es casi del ancho de la punta de tu dedo; un metro es un paso largo. Elige la unidad que le quede bien al objeto."),
    example: (n) => l(`A pencil is about ${n * 2} centimeters long — you would measure it with a ruler in centimeters. A door is about 2 meters tall — you would not measure it in centimeters one by one, you would use meters! Pick the unit that matches the size.`, `Un lápiz mide unos ${n * 2} centímetros — lo mides con una regla en centímetros. Una puerta mide unos 2 metros de alto — ¡no la medirías centímetro por centímetro, usarías metros! Elige la unidad según el tamaño.`),
    make: (n) => [
      numQ(l(`A ribbon is ${n * 10} cm long. How many meters is that?`, `Una cinta mide ${n * 10} cm. ¿Cuántos metros son?`), n, n, l(`100 cm = 1 m, so ${n * 10} cm = ${n} m.`, `100 cm = 1 m, así que ${n * 10} cm = ${n} m.`)),
      numQ(l("1 meter = how many centimeters?", "¿1 metro = cuántos centímetros?"), 100, n + 1, l("A meter is 100 centimeters.", "Un metro son 100 centímetros.")),
      mc(l("Which unit measures a door best?", "¿Qué unidad mide mejor una puerta?"), l("Meters", "Metros"), [l("Centimeters", "Centímetros"), l("Kilometers", "Kilómetros")], l("A door is a couple of meters tall.", "Una puerta mide un par de metros."), n + 2),
      mc(l("Which is the best estimate for a new pencil?", "¿Cuál es la mejor estimación para un lápiz nuevo?"), l("About 20 centimeters", "Unos 20 centímetros"), [l("About 2 meters", "Unos 2 metros"), l("About 1 kilometer", "Unos 1 kilómetro")], l("A pencil is about as long as your hand and forearm.", "Un lápiz mide casi lo que tu mano y antebrazo."), n + 3),
      numQ(l(`A 30 cm ruler and a ${n * 5} cm ribbon overlap end to end. Total length?`, `Una regla de 30 cm y una cinta de ${n * 5} cm se unen de extremo a extremo. ¿Longitud total?`), 30 + n * 5, n + 4, l(`30 + ${n * 5} = ${30 + n * 5} cm.`, `30 + ${n * 5} = ${30 + n * 5} cm.`)),
    ],
  },
  {
    emoji: "🍫",
    skill: l("Arrays: rows and columns", "Arreglos: filas y columnas"),
    idea: l("Things arranged in equal rows make an array. 3 rows with 4 in each row is 3 × 4 = 12. Arrays are the bridge between adding and multiplying!", "Las cosas en filas iguales forman un arreglo. 3 filas con 4 en cada fila es 3 × 4 = 12. ¡Los arreglos son el puente entre sumar y multiplicar!"),
    example: (n) => { const r = Math.min(n, 5), c = n; return l(`An egg carton has ${r} rows with ${c} spots in each row. Count by the rows: ${c}, ${c * 2}, ${c * 3}… up to ${r * c} spots. Or add: ${Array(r).fill(c).join(" + ")} = ${r * c}.`, `Una caja de huevos tiene ${r} filas con ${c} espacios cada una. Cuenta por filas: ${c}, ${c * 2}, ${c * 3}… hasta ${r * c} espacios. O suma: ${Array(r).fill(c).join(" + ")} = ${r * c}.`); },
    make: (n) => { const r = Math.min(n, 5), c = n; return [
      numQ(l(`${r} rows of ${c} — how many in all?`, `${r} filas de ${c} — ¿cuántos en total?`), r * c, n, l(`${r} × ${c} = ${r * c}.`, `${r} × ${c} = ${r * c}.`)),
      numQ(l(`Skip count: ${c}, ${c * 2}, ${c * 3}, ___`, `Cuenta de ${c} en ${c}: ${c}, ${c * 2}, ${c * 3}, ___`), c * 4, n + 1, l(`Each row adds ${c} more.`, `Cada fila suma ${c} más.`)),
      numQ(l(`${r} rows + ${c} columns (counted once) = ?`, `${r} filas + ${c} columnas (contadas una vez) = ¿?`), r + c, n + 2, l(`${r} + ${c} = ${r + c}.`, `${r} + ${c} = ${r + c}.`)),
      numQ(l(`A classroom has ${r} rows of ${c} desks. How many desks?`, `Un salón tiene ${r} filas de ${c} pupitres. ¿Cuántos pupitres?`), r * c, n + 3, l(`${r} × ${c} = ${r * c} desks.`, `${r} × ${c} = ${r * c} pupitres.`)),
      numQ(l(`Turn the array sideways: ${c} rows of ${r}. How many now?`, `Gira el arreglo: ${c} filas de ${r}. ¿Cuántos ahora?`), c * r, n + 4, l(`Turning it sideways does not change the total: ${r * c}.`, `Girarlo no cambia el total: ${r * c}.`)),
    ]; },
  },
  {
    emoji: "📊",
    skill: l("Tally charts and graphs", "Tablas y gráficas"),
    idea: l("We can collect data with tally marks — one mark per vote — and show it in a picture graph. Graphs make it easy to see which group has more, less, or how many in all.", "Recolectamos datos con marcas de conteo — una marca por voto — y las mostramos en una gráfica. Las gráficas facilitan ver qué grupo tiene más, menos o cuántos en total."),
    example: (n) => l(`The class votes on pets: 🐶 dogs get ${n} votes, 🐱 cats get ${n - 1}, 🐰 rabbits get ${n - 2}. The picture graph shows the dog bar tallest — dogs win! Total votes: ${n + (n - 1) + (n - 2)}.`, `La clase vota por mascotas: 🐶 perros reciben ${n} votos, 🐱 gatos ${n - 1}, 🐰 conejos ${n - 2}. En la gráfica, la barra de los perros es la más alta — ¡ganaron los perros! Votos totales: ${n + (n - 1) + (n - 2)}.`),
    make: (n) => { const d = n, c = n - 1, r = n - 2; return [
      mc(l(`Votes: 🐶 ${d}, 🐱 ${c}, 🐰 ${r}. Which got the MOST?`, `Votos: 🐶 ${d}, 🐱 ${c}, 🐰 ${r}. ¿Quién recibió MÁS?`), l("🐶 dogs", "🐶 perros"), [l("🐱 cats", "🐱 gatos"), l("🐰 rabbits", "🐰 conejos")], l(`${d} is the biggest number.`, `${d} es el número más grande.`), n),
      numQ(l(`How many more 🐶 than 🐱?`, `¿Cuántos más 🐶 que 🐱?`), d - c, n + 1, l(`${d} − ${c} = ${d - c}.`, `${d} − ${c} = ${d - c}.`)),
      numQ(l(`Total votes for all three pets?`, `¿Votos totales de las tres mascotas?`), d + c + r, n + 2, l(`${d} + ${c} + ${r} = ${d + c + r}.`, `${d} + ${c} + ${r} = ${d + c + r}.`)),
      mc(l(`Which got the FEWEST votes?`, `¿Quién recibió MENOS votos?`), l("🐰 rabbits", "🐰 conejos"), [l("🐶 dogs", "🐶 perros"), l("🐱 cats", "🐱 gatos")], l(`${r} is the smallest number.`, `${r} es el número más pequeño.`), n + 3),
      numQ(l(`If 🐶 gets ${d + 2} more votes, how many does it have?`, `Si 🐶 recibe ${d + 2} votos más, ¿cuántos tiene?`), d + d + 2, n + 4, l(`${d} + ${d + 2} = ${d + d + 2}.`, `${d} + ${d + 2} = ${d + d + 2}.`)),
    ]; },
  },
  {
    emoji: "🔢",
    skill: l("Hundreds: three-digit numbers", "Centenas: números de tres cifras"),
    idea: l("Ten tens make one hundred! Three-digit numbers have hundreds, tens and ones: 253 is 2 hundreds, 5 tens, 3 ones. Bigger numbers, same idea.", "¡Diez decenas hacen una centena! Los números de tres cifras tienen centenas, decenas y unidades: 253 son 2 centenas, 5 decenas, 3 unidades. Números más grandes, misma idea."),
    example: (n) => l(`100 + ${n * 10} + ${n} = ${100 + n * 10 + n}. That's ${Math.floor((100 + n * 10 + n) / 100)} hundred(s), ${Math.floor(((100 + n * 10 + n) % 100) / 10)} ten(s), ${n} one(s). Just like two digits, but one place bigger!`, `100 + ${n * 10} + ${n} = ${100 + n * 10 + n}. Son ${Math.floor((100 + n * 10 + n) / 100)} centena(s), ${Math.floor(((100 + n * 10 + n) % 100) / 10)} decena(s), ${n} unidad(es). ¡Como los números de dos cifras, pero un lugar más grande!`),
    make: (n) => { const num = 100 + n * 10 + n; return [
      numQ(l(`100 + ${n * 10} + ${n} = ?`, `100 + ${n * 10} + ${n} = ¿?`), num, n, l(`Add the parts: ${num}.`, `Suma las partes: ${num}.`)),
      numQ(l(`How many hundreds in ${num}?`, `¿Cuántas centenas hay en ${num}?`), Math.floor(num / 100), n + 1, l("The leftmost digit counts hundreds.", "La cifra de la izquierda cuenta las centenas.")),
      numQ(l(`What comes after 199?`, `¿Qué viene después de 199?`), 200, n + 2, l("10 tens bundle into a new hundred: 200.", "10 decenas forman una nueva centena: 200.")),
      numQ(l(`${num} − 100 = ?`, `${num} − 100 = ¿?`), num - 100, n + 3, l("Take away one hundred.", "Quita una centena.")),
      mc(l(`Which is greater: ${num} or ${num - 100}?`, `¿Cuál es mayor: ${num} o ${num - 100}?`), l(String(num), String(num)), [l(String(num - 100), String(num - 100)), l("They are equal", "Son iguales")], l(`${num} has one more hundred.`, `${num} tiene una centena más.`), n + 4),
    ]; },
  },
];

export const SPROUT_PLANS: GradePlan[] = [
  {
    grade: "K",
    emoji: "🧱",
    theme: l("Count & Play", "Cuenta y Juega"),
    themeLine: l("Hands-on counting, shapes, patterns and sorting — learning through play.", "Conteo práctico, formas, patrones y clasificación — aprender jugando."),
    units: kUnits,
  },
  {
    grade: "1",
    emoji: "🔢",
    theme: l("Number Explorers", "Exploradores de Números"),
    themeLine: l("Adding, subtracting, measuring and telling time with numbers up to 20.", "Sumar, restar, medir y leer la hora con números hasta 20."),
    units: g1Units,
  },
  {
    grade: "2",
    emoji: "🔍",
    theme: l("Place Value Detectives", "Detectives del Valor Posicional"),
    themeLine: l("Cracking two- and three-digit numbers, money, time and arrays.", "Descifrar números de dos y tres cifras, dinero, hora y arreglos."),
    units: g2Units,
  },
];

export const SPROUT_YEAR = SPROUT_PLANS.flatMap(buildYear2);

function buildYear2(plan: GradePlan): LearningModule[] {
  return buildYear(plan);
}

import { buildYear } from "./core";
import type { LearningModule } from "../types";
