import type { L } from '@/content/types';
export type AdventureId = 'entrepreneur' | 'island' | 'inventor' | 'world' | 'time';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type AdventureSave = { difficulty: Difficulty; stage: number; completed: boolean; updatedAt: string; data: Record<string, unknown> };
export const phrase = (en: string, es: string): L => ({ en, es });
export const DIFFICULTIES: { id: Difficulty; label: L }[] = [
  { id: 'beginner', label: phrase('Beginner', 'Principiante') },
  { id: 'intermediate', label: phrase('Intermediate', 'Intermedio') },
  { id: 'advanced', label: phrase('Advanced', 'Avanzado') },
];
export const ADVENTURES: { id: AdventureId; title: L; description: L; skill: L; icon: string }[] = [
  { id: 'entrepreneur', title: phrase('Young Entrepreneur', 'Joven emprendedor'), description: phrase('Dream up a product. Open your shop. Turn 100 pretend coins into a business.', 'Inventa un producto. Abre tu tienda. Convierte 100 monedas ficticias en un negocio.'), skill: phrase('Money · Creativity · Decisions', 'Dinero · Creatividad · Decisiones'), icon: '💡' },
  { id: 'island', title: phrase('The Lost Island', 'La isla perdida'), description: phrase('Follow a tropical trail, uncover secret codes and find the hidden treasure.', 'Sigue un sendero tropical, descubre códigos secretos y encuentra el tesoro.'), skill: phrase('Logic · Science · Geography', 'Lógica · Ciencia · Geografía'), icon: '🏝️' },
  { id: 'inventor', title: phrase('Inventor’s Lab', 'Laboratorio de inventores'), description: phrase('Design, test and improve six inventions that make everyday life better.', 'Diseña, prueba y mejora seis inventos que mejoran la vida cotidiana.'), skill: phrase('Engineering · Experimentation', 'Ingeniería · Experimentación'), icon: '🔬' },
  { id: 'world', title: phrase('Build Your Dream World', 'Construye tu mundo ideal'), description: phrase('Build a living town where people, wildlife and nature can thrive.', 'Construye un pueblo donde las personas, los animales y la naturaleza prosperen.'), skill: phrase('Sustainability · Planning', 'Sostenibilidad · Planificación'), icon: '🌎' },
  { id: 'time', title: phrase('Time Travel Academy', 'Academia de viajes en el tiempo'), description: phrase('Step through eight portals. Discover history and assemble your timeline.', 'Cruza ocho portales. Descubre la historia y completa tu línea del tiempo.'), skill: phrase('History · Evidence · Discovery', 'Historia · Evidencia · Descubrimiento'), icon: '⏳' },
];
export const STARTING_COINS = 100;
export const difficultyIndex = (d: Difficulty) => DIFFICULTIES.findIndex(x => x.id === d);
export type Trade = { sold: number; revenue: number; expenses: number; profit: number; feedback: L };
export function tradeDay(stock: number, price: number, unitCost: number, day: number, difficulty: Difficulty, response: string): Trade {
  const demand = Math.max(1, 12 - Math.max(0, price - unitCost - 2) * (difficultyIndex(difficulty) + 1) + (response === 'quality' ? 2 : 0));
  const sold = Math.min(stock, demand);
  const expenses = stock * unitCost + (response === 'quality' ? 4 : 0) + (day === 2 && response !== 'shelter' ? 6 : 0);
  const revenue = sold * price;
  return { sold, revenue, expenses, profit: revenue - expenses, feedback: price > unitCost + 5 ? phrase('Your price feels high. Could you offer better value?', 'El precio parece alto. ¿Puedes ofrecer más valor?') : sold < stock ? phrase('Some supplies remain. Buy fewer next time to reduce waste.', 'Quedan suministros. Compra menos la próxima vez para reducir desperdicios.') : phrase('We loved your shop! Can you meet tomorrow’s demand?', '¡Nos encantó tu tienda! ¿Puedes atender la demanda de mañana?') };
}
export type Building = 'house' | 'school' | 'park' | 'garden' | 'road' | 'solar' | 'wind' | 'forest';
export const BUILDINGS: { id: Building; label: L; cost: number; icon: string }[] = [
  { id: 'house', label: phrase('House', 'Casa'), cost: 12, icon: '🏠' },
  { id: 'school', label: phrase('School', 'Escuela'), cost: 20, icon: '🏫' },
  { id: 'park', label: phrase('Park', 'Parque'), cost: 8, icon: '🌳' },
  { id: 'garden', label: phrase('Food garden', 'Huerto'), cost: 10, icon: '🥕' },
  { id: 'road', label: phrase('Road', 'Camino'), cost: 3, icon: '🛤️' },
  { id: 'solar', label: phrase('Solar energy', 'Energía solar'), cost: 18, icon: '☀️' },
  { id: 'wind', label: phrase('Wind energy', 'Energía eólica'), cost: 16, icon: '🌬️' },
  { id: 'forest', label: phrase('Wildlife habitat', 'Hábitat natural'), cost: 6, icon: '🦥' },
];
export function worldMetrics(cells: (Building | null)[]) {
  const count = (id: Building) => cells.filter(x => x === id).length;
  return { homes: count('house'), school: count('school'), food: count('garden') * 4, energy: count('solar') * 3 + count('wind') * 2, nature: count('park') + count('forest'), roads: count('road'), cost: cells.reduce<number>((total, id) => total + (BUILDINGS.find(b => b.id === id)?.cost ?? 0), 0) };
}
export function worldReady(cells: (Building | null)[], d: Difficulty) {
  const m = worldMetrics(cells); const homes = difficultyIndex(d) + 1;
  return m.homes >= homes && m.school >= 1 && m.food >= homes * 2 && m.energy >= homes && m.nature >= 2 && m.roads >= 1;
}
export const getNumber = (data: Record<string, unknown>, key: string, fallback = 0) => typeof data[key] === 'number' && Number.isFinite(data[key]) ? data[key] as number : fallback;
export const getString = (data: Record<string, unknown>, key: string, fallback = '') => typeof data[key] === 'string' ? data[key] as string : fallback;
export const getStrings = (data: Record<string, unknown>, key: string): string[] => Array.isArray(data[key]) ? data[key].filter((x: unknown): x is string => typeof x === 'string') : [];
