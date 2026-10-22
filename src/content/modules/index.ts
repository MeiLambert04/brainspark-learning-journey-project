import type { LearningModule } from "../types";
import { moneyBasics } from "./money-basics";

/** Register new modules here. */
export const MODULES: LearningModule[] = [moneyBasics];
export const getModule = (id: string) => MODULES.find((m) => m.id === id);
