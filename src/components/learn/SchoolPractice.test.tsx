import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { getSchoolAssessment } from "@/content/school-assessments";
import { yearFor } from "@/content/curriculum";
import { ProgressProvider } from "@/lib/progress";
import { PracticeQuestion } from "./QuestionCard";
import { SchoolAssessment } from "./SchoolAssessment";
import { SchoolGame } from "./SchoolGames";

afterEach(cleanup);
const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const question = yearFor("12")[0]!.practice[0]!;

describe("School practice and assessment", () => {
  it("walks through Grade 12 compound interest before unlocking a new attempt", () => {
    render(
      <ProgressProvider>
        <PracticeQuestion q={question} onCorrect={() => {}} coach />
      </ProgressProvider>,
    );
    const wrong = question.options.find((_, i) => i !== question.answer)!.en;
    click(wrong);
    click("Check");
    expect(screen.getByRole("heading", { name: "Sparky’s walkthrough" })).toHaveFocus();
    expect(screen.getByText(question.steps![0]!.en)).toBeVisible();
    expect(screen.getByRole("button", { name: wrong })).toBeDisabled();
    click("Next step");
    expect(screen.getByText(question.steps![1]!.en)).toBeVisible();
    click("Next step");
    click("Back to the question");
    click(question.options[question.answer]!.en);
    click("Check");
    expect(screen.getByRole("button", { name: "Next" })).toBeVisible();
  });

  it("scores the answers first and then coaches after a missed quiz answer", () => {
    const submit = vi.fn();
    render(
      <ProgressProvider>
        <SchoolAssessment questions={[question]} passPercent={60} onSubmit={submit} />
      </ProgressProvider>,
    );
    click(question.options.find((_, i) => i !== question.answer)!.en);
    expect(screen.queryByRole("heading", { name: "Sparky’s walkthrough" })).toBeNull();
    click("Submit");
    expect(submit).toHaveBeenCalledWith({ correct: 0, total: 1, percent: 0, passed: false });
    expect(screen.getByRole("heading", { name: "Sparky’s walkthrough" })).toBeVisible();
    click("Next step");
    click("Next step");
    click("Finish review");
    expect(screen.getByRole("button", { name: "Try again" })).toBeVisible();
  });

  it("builds 36 weekly quizzes by grade alongside the existing tests", () => {
    expect(getSchoolAssessment("12-week1")?.questions).toHaveLength(10);
    expect(getSchoolAssessment("k-week36")?.grade).toBe("K");
    expect(getSchoolAssessment("12-week37")).toBeUndefined();
    expect(getSchoolAssessment("12-unit1")?.questions).toHaveLength(10);
  });

  it("plays Number Trail to the finish, and restarts it", () => {
    render(
      <ProgressProvider>
        <SchoolGame game="number-trail" grade="12" />
      </ProgressProvider>,
    );
    for (const day of yearFor("12").slice(0, 5)) {
      const q = day.practice.find((item) => item.steps?.length)!;
      click(q.options[q.answer]!.en);
      click("Check");
      click("Next");
    }
    expect(screen.getByRole("heading", { name: "You lit the whole trail!" })).toBeVisible();
    click("New trail");
    expect(screen.getByRole("button", { name: "Check" })).toBeDisabled();
  });

  it("coaches a wrong match, then lets players complete all four pairs", () => {
    const unique = [...new Map(yearFor("12").map((day) => [day.skills[0]!.en, day])).values()];
    render(
      <ProgressProvider>
        <SchoolGame game="concept-match" grade="12" />
      </ProgressProvider>,
    );
    click(unique[0]!.skills[0]!.en);
    click(unique[1]!.lesson[0]!.body.en);
    expect(screen.getByRole("heading", { name: "Sparky’s walkthrough" })).toBeVisible();
    click("Next step");
    click("Back to matching");
    click(unique[0]!.lesson[0]!.body.en);
    for (const lesson of unique.slice(1, 4)) {
      click(lesson.skills[0]!.en);
      click(lesson.lesson[0]!.body.en);
    }
    expect(screen.getByRole("status")).toHaveTextContent("You matched every idea!");
  });
});
