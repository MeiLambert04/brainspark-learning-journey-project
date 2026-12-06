import type { LearningModule } from "../types";
import { moneyBasics } from "./money-basics";
import { YEAR } from "../curriculum";
import { GAMES, STUDIO } from "./studio-games";
import { LABS } from "./labs";
import { READING_MODULES } from "./early-reading";

/** Register new modules here. */
export const MODULES: LearningModule[] = [moneyBasics, ...GAMES, ...STUDIO, ...LABS, ...READING_MODULES, ...YEAR];
const BY_ID = new Map(MODULES.map((m) => [m.id, m]));
export const getModule = (id: string) => BY_ID.get(id);
