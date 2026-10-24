import type { LearningModule } from "../types";

export const moneyBasics = {
  id: "money-basics",
  category: "money-bitcoin",
  bands: ["explorer"],
  title: { en: "Spark Coins: Needs, Wants & Budgets", es: "Monedas Spark: necesidades, deseos y presupuestos" },
  summary: { en: "Learn the difference between needs and wants, then plan a budget with pretend Spark Coins.", es: "Aprende la diferencia entre necesidades y deseos, y planea un presupuesto con monedas Spark de juego." },
  skills: [
    { en: "Needs vs. wants", es: "Necesidades vs. deseos" },
    { en: "Budgeting", es: "Presupuesto" },
    { en: "Saving", es: "Ahorro" },
    { en: "Making choices", es: "Tomar decisiones" },
  ],
  lesson: [
    { emoji: "🪙", title: { en: "Money is a tool", es: "El dinero es una herramienta" }, body: { en: "People trade money for things they need and want. It's limited, so we choose carefully. Here we use Spark Coins — pretend money, just for practice.", es: "Las personas cambian dinero por cosas que necesitan y desean. Es limitado, así que elegimos con cuidado. Aquí usamos monedas Spark — dinero de juego para practicar." } },
    { emoji: "🏠", title: { en: "Needs", es: "Necesidades" }, body: { en: "Needs are things you must have to live and be healthy: food, water, a home, clothes for the weather, and school supplies.", es: "Las necesidades son cosas que debes tener para vivir y estar sano: comida, agua, un hogar, ropa para el clima y útiles escolares." } },
    { emoji: "🎮", title: { en: "Wants", es: "Deseos" }, body: { en: "Wants are things that are fun or nice to have, like toys, games or treats. Wants are okay! We just take care of needs first.", es: "Los deseos son cosas divertidas o bonitas, como juguetes, juegos o golosinas. ¡Está bien tenerlos! Solo cubrimos las necesidades primero." } },
    { emoji: "📋", title: { en: "A budget is a plan", es: "Un presupuesto es un plan" }, body: { en: "A budget shows how much money you have and how you'll use it. Good budgets cover needs, leave room for a want, and save a little.", es: "Un presupuesto muestra cuánto dinero tienes y cómo lo usarás. Un buen presupuesto cubre necesidades, deja espacio para un deseo y ahorra un poco." } },
  ],
  practice: [
    { id: "p1", prompt: { en: "Is a warm winter coat a need or a want?", es: "¿Un abrigo para el invierno es necesidad o deseo?" }, options: [{ en: "Need", es: "Necesidad" }, { en: "Want", es: "Deseo" }], answer: 0, hint: { en: "Think: does it keep you safe and healthy?", es: "Piensa: ¿te mantiene seguro y sano?" }, explain: { en: "It protects you from cold, so it's a need.", es: "Te protege del frío, así que es una necesidad." } },
    { id: "p2", prompt: { en: "Is a new video game a need or a want?", es: "¿Un videojuego nuevo es necesidad o deseo?" }, options: [{ en: "Need", es: "Necesidad" }, { en: "Want", es: "Deseo" }], answer: 1, hint: { en: "Could you stay healthy without it?", es: "¿Podrías estar sano sin él?" }, explain: { en: "Fun, but not required — it's a want.", es: "Divertido, pero no necesario — es un deseo." } },
    { id: "p3", prompt: { en: "You have 10 coins. Lunch costs 6. How many are left?", es: "Tienes 10 monedas. El almuerzo cuesta 6. ¿Cuántas quedan?" }, options: [{ en: "3", es: "3" }, { en: "4", es: "4" }, { en: "16", es: "16" }], answer: 1, hint: { en: "Subtract the cost from what you have.", es: "Resta el costo a lo que tienes." }, explain: { en: "10 − 6 = 4 coins left.", es: "10 − 6 = quedan 4 monedas." } },
  ],
  quiz: [
    { id: "q1", prompt: { en: "Which one is a NEED?", es: "¿Cuál es una NECESIDAD?" }, options: [{ en: "Candy", es: "Dulces" }, { en: "Drinking water", es: "Agua potable" }, { en: "Stickers", es: "Calcomanías" }], answer: 1, hint: { en: "", es: "" }, explain: { en: "Water keeps you alive.", es: "El agua te mantiene vivo." } },
    { id: "q2", prompt: { en: "What is a budget?", es: "¿Qué es un presupuesto?" }, options: [{ en: "A plan for using money", es: "Un plan para usar el dinero" }, { en: "A kind of bank", es: "Un tipo de banco" }, { en: "A shopping list of toys", es: "Una lista de juguetes" }], answer: 0, hint: { en: "", es: "" }, explain: { en: "A budget is a money plan.", es: "Un presupuesto es un plan de dinero." } },
    { id: "q3", prompt: { en: "What should a budget cover first?", es: "¿Qué debe cubrir primero un presupuesto?" }, options: [{ en: "Wants", es: "Deseos" }, { en: "Needs", es: "Necesidades" }, { en: "Nothing", es: "Nada" }], answer: 1, hint: { en: "", es: "" }, explain: { en: "Needs come first.", es: "Las necesidades van primero." } },
    { id: "q4", prompt: { en: "You save 2 coins a week. How many after 5 weeks?", es: "Ahorras 2 monedas por semana. ¿Cuántas tendrás en 5 semanas?" }, options: [{ en: "7", es: "7" }, { en: "10", es: "10" }, { en: "25", es: "25" }], answer: 1, hint: { en: "", es: "" }, explain: { en: "2 × 5 = 10.", es: "2 × 5 = 10." } },
    { id: "q5", prompt: { en: "Is it okay to buy a want?", es: "¿Está bien comprar un deseo?" }, options: [{ en: "Never", es: "Nunca" }, { en: "Yes, after needs are covered", es: "Sí, después de cubrir las necesidades" }, { en: "Only wants matter", es: "Solo importan los deseos" }], answer: 1, hint: { en: "", es: "" }, explain: { en: "Wants are fine once needs are handled.", es: "Los deseos están bien cuando las necesidades están cubiertas." } },
  ],
  game: {
    type: "budget-builder",
    budget: 20,
    intro: { en: "You have 20 Spark Coins for the week. Cover every need, then pick wants if you have coins left.", es: "Tienes 20 monedas Spark para la semana. Cubre todas las necesidades y luego elige deseos si te sobran monedas." },
    items: [
      { id: "lunch", emoji: "🥪", label: { en: "School lunches", es: "Almuerzos escolares" }, cost: 8, kind: "need" },
      { id: "notebook", emoji: "📓", label: { en: "Notebook", es: "Cuaderno" }, cost: 3, kind: "need" },
      { id: "bus", emoji: "🚌", label: { en: "Bus pass", es: "Pase de bus" }, cost: 4, kind: "need" },
      { id: "game", emoji: "🎮", label: { en: "Game app", es: "App de juego" }, cost: 6, kind: "want" },
      { id: "ice", emoji: "🍦", label: { en: "Ice cream", es: "Helado" }, cost: 2, kind: "want" },
      { id: "sticker", emoji: "✨", label: { en: "Sticker pack", es: "Calcomanías" }, cost: 3, kind: "want" },
    ],
  },
  reflection: [
    { en: "What is one need and one want in your own life?", es: "¿Cuál es una necesidad y un deseo en tu vida?" },
    { en: "How would you explain a budget to a friend?", es: "¿Cómo le explicarías un presupuesto a un amigo?" },
  ],
} satisfies LearningModule;
