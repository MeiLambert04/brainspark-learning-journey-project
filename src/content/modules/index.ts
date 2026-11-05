import type { LearningModule } from "../types";
import { moneyBasics } from "./money-basics";
import { YEAR } from "../curriculum";
import { GAMES, STUDIO } from "./studio-games";

/** Register new modules here. */
export const MODULES: LearningModule[] = [moneyBasics, ...GAMES, ...STUDIO, ...YEAR];
const BY_ID = new Map(MODULES.map((m) => [m.id, m]));
export const getModule = (id: string) => BY_ID.get(id);
