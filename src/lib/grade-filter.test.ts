import { describe, expect, it } from "vitest";
import { belongsToGrade } from "./progress";

describe("progress per grade", () => {
  it("hides Kindergarten lessons from a Grade 12 student", () => {
    expect(belongsToGrade("school-k-w01d1", "12")).toBe(false);
  });
  it("keeps the student's own grade lessons", () => {
    expect(belongsToGrade("school-12-w01d1", "12")).toBe(true);
  });
});
