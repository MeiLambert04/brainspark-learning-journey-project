import type { LearningModule } from "../types";
import { moneyBasics } from "./money-basics";
import { YEAR } from "../curriculum";

/** Register new modules here. */
export const MODULES: LearningModule[] = [moneyBasics, ...YEAR];
const BY_ID = new Map(MODULES.map((m) => [m.id, m]));
export const getModule = (id: string) => BY_ID.get(id);
