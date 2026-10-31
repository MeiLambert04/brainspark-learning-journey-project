import { buildYear, type GradePlan } from "./core";
import { SPROUT_PLANS } from "./sprout";
import { UPPER_PLANS } from "./upper";
import type { GradeId } from "../types";

export const PLANS: GradePlan[] = [...SPROUT_PLANS, ...UPPER_PLANS];
export const YEAR = PLANS.flatMap(buildYear);
export const planFor = (g: GradeId | null) => PLANS.find((p) => p.grade === g);
export const yearFor = (g: GradeId) => YEAR.filter((m) => m.grades?.[0] === g);
