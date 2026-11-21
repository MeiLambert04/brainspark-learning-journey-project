import type { GradeId, L } from "../types";

const text = (en: string, es: string): L => ({ en, es });

export function schoolChallenge(grade: GradeId, seed: number, week: number) {
  const n = 2 + (seed % 7) + Math.floor((week - 1) / 12);
  const problem = (prompt: L, answer: number, first: L, second: L, wrong: number[]) => ({
    prompt,
    answer,
    wrong,
    steps: [first, second],
  });

  switch (grade) {
    case "K": {
      const start = 3 + (n % 4);
      return problem(
        text(
          `You have ${start} blocks. Add 2, then put 1 away. How many are left?`,
          `Tienes ${start} bloques. Agrega 2 y guarda 1. ¿Cuántos quedan?`,
        ),
        start + 1,
        text(
          `Count 2 more than ${start}: ${start + 2}.`,
          `Cuenta 2 más que ${start}: ${start + 2}.`,
        ),
        text("Take 1 away from that new group.", "Quita 1 de ese grupo."),
        [start + 2, start - 1],
      );
    }
    case "1":
    case "2": {
      const start = (grade === "1" ? 12 : 28) + n;
      const add = grade === "1" ? 7 : 19;
      return problem(
        text(
          `A basket has ${start} apples. You add ${add} and share 8. How many are left?`,
          `Hay ${start} manzanas. Agregas ${add} y repartes 8. ¿Cuántas quedan?`,
        ),
        start + add - 8,
        text(
          `Add ${start} and ${add} to get ${start + add}.`,
          `Suma ${start} y ${add} para obtener ${start + add}.`,
        ),
        text(
          "Subtract the 8 apples you shared from the new total.",
          "Resta las 8 manzanas que repartiste del total nuevo.",
        ),
        [start + add, start - 8],
      );
    }
    case "3":
    case "4": {
      const rows = grade === "3" ? 4 : 7;
      const sold = grade === "3" ? 5 : 13;
      return problem(
        text(
          `There are ${rows} trays with ${n} buns each. After selling ${sold}, how many buns remain?`,
          `Hay ${rows} bandejas con ${n} panes cada una. Si venden ${sold}, ¿cuántos panes quedan?`,
        ),
        rows * n - sold,
        text(
          `Multiply ${rows} trays × ${n} buns to get ${rows * n} in all.`,
          `Multiplica ${rows} bandejas × ${n} panes: hay ${rows * n} en total.`,
        ),
        text(`Subtract the ${sold} buns that were sold.`, `Resta los ${sold} panes vendidos.`),
        [rows * n, rows + n],
      );
    }
    case "5":
    case "6": {
      const total = n * 20;
      const remaining = grade === "5" ? 5 : 10;
      return problem(
        text(
          `You have ${total} liters. Use one quarter, then add ${remaining} liters. How many liters do you have now?`,
          `Tienes ${total} litros. Usas un cuarto y agregas ${remaining} litros. ¿Cuántos litros tienes ahora?`,
        ),
        total * 0.75 + remaining,
        text(
          `Divide ${total} by 4 to find the ${total / 4} liters used.`,
          `Divide ${total} entre 4 para hallar los ${total / 4} litros usados.`,
        ),
        text(
          `Subtract what was used, then add ${remaining} liters.`,
          `Resta lo usado y luego agrega ${remaining} litros.`,
        ),
        [total + remaining, total * 0.75],
      );
    }
    case "7":
    case "8": {
      const a = grade === "7" ? 3 : 5;
      return problem(
        text(
          `Solve ${a}(x + 4) − 7 = ${a * (n + 4) - 7}.`,
          `Resuelve ${a}(x + 4) − 7 = ${a * (n + 4) - 7}.`,
        ),
        n,
        text(
          `Add 7 to both sides. The right side becomes ${a * (n + 4)}.`,
          `Suma 7 a ambos lados. El lado derecho queda en ${a * (n + 4)}.`,
        ),
        text(
          `Divide by ${a}, then subtract 4 to isolate x.`,
          `Divide entre ${a} y resta 4 para despejar x.`,
        ),
        [n + 4, n + 7],
      );
    }
    case "9":
    case "10": {
      const b = grade === "9" ? 4 : 7;
      return problem(
        text(
          `If x + y = ${n + b} and 2x − y = ${2 * n - b}, what is 3y?`,
          `Si x + y = ${n + b} y 2x − y = ${2 * n - b}, ¿cuánto vale 3y?`,
        ),
        3 * b,
        text(
          `Add the equations to eliminate y: 3x = ${3 * n}, so x = ${n}.`,
          `Suma las ecuaciones para eliminar y: 3x = ${3 * n}, así que x = ${n}.`,
        ),
        text(
          `Substitute x into x + y = ${n + b}, then multiply the resulting y by 3.`,
          `Sustituye x en x + y = ${n + b} y multiplica y por 3.`,
        ),
        [b, 3 * n],
      );
    }
    case "11": {
      const amount = 100 + 25 * n;
      const result = amount * 4 - 30;
      return problem(
        text(
          `A colony starts with ${amount} organisms and doubles every hour. After 2 hours, 30 are moved. How many remain?`,
          `Una colonia tiene ${amount} organismos y se duplica cada hora. Tras 2 horas, retiran 30. ¿Cuántos quedan?`,
        ),
        result,
        text(
          `Two doublings multiply ${amount} by 2², giving ${amount * 4}.`,
          `Dos duplicaciones multiplican ${amount} por 2², lo que da ${amount * 4}.`,
        ),
        text(
          "Subtract 30 from the population after both doublings.",
          "Resta 30 de la población después de ambas duplicaciones.",
        ),
        [amount * 4, amount * 2 - 30],
      );
    }
    case "12": {
      const principal = n * 100;
      const result = n * 121 - 25;
      return problem(
        text(
          `An account starts with ${principal} fictional coins and earns 10% compound interest per year. After 2 years, you withdraw 25 coins. What balance remains?`,
          `Una cuenta empieza con ${principal} monedas ficticias y gana un interés compuesto anual del 10%. Tras 2 años, retiras 25 monedas. ¿Qué saldo queda?`,
        ),
        result,
        text(
          `Multiply by 1.10 each year: ${principal} becomes ${n * 110}, then ${n * 121}.`,
          `Multiplica por 1,10 cada año: ${principal} pasa a ${n * 110} y luego a ${n * 121}.`,
        ),
        text(
          "Subtract the 25-coin withdrawal only after calculating both years of growth.",
          "Resta las 25 monedas retiradas después de calcular el crecimiento de ambos años.",
        ),
        [n * 120 - 25, n * 121],
      );
    }
  }
}
