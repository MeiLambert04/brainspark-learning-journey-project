import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { getCategory } from "@/content/categories";
import { getModule } from "@/content/modules";
import { ProgressProvider } from "@/lib/progress";
import { HandsOnProjects } from "./HandsOnProjects";
import { PracticeQuestion } from "./QuestionCard";
import { SchoolAssessment } from "./SchoolAssessment";
import { NarrationButton } from "./SpeakButton";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function mockSpeech() {
  const speak = vi.fn();
  const cancel = vi.fn();
  class TestUtterance {
    constructor(readonly text: string) {}
  }
  vi.stubGlobal("speechSynthesis", { speak, cancel, getVoices: () => [] });
  vi.stubGlobal("SpeechSynthesisUtterance", TestUtterance);
  return { speak, cancel };
}

it("connects all four reading lessons to the live category", () => {
  const category = getCategory("early-reading");
  expect(category?.status).toBe("live");
  expect(category?.moduleIds.map((id) => getModule(id)?.id)).toEqual([
    "reading-first-sounds",
    "reading-blend-words",
    "reading-first-sentences",
    "reading-little-story",
  ]);
});

it("reads a practice question and its choices and shows a speaker on every quiz question", () => {
  const { speak } = mockSpeech();
  const questions = getModule("reading-first-sounds")!.quiz;
  render(
    <ProgressProvider>
      <PracticeQuestion q={questions[0]!} onCorrect={() => {}} />
      <SchoolAssessment questions={questions} passPercent={60} onSubmit={() => {}} />
    </ProgressProvider>,
  );
  const speakers = screen.getAllByRole("button", { name: "Read aloud" });
  expect(speakers).toHaveLength(questions.length + 1);
  fireEvent.click(speakers[0]!);
  const utterance = speak.mock.calls[0]![0];
  expect(utterance.lang).toBe("en-US");
  expect(utterance.text).toContain(questions[0]!.prompt.en);
  expect(utterance.text).toContain("Choice 2. S");
  expect(utterance.text).not.toContain(questions[0]!.explain.en);
});

it("interrupts previous narration and stops when the active button is removed", () => {
  const { speak, cancel } = mockSpeech();
  const { unmount } = render(
    <>
      <NarrationButton lang="en" text="First question" />
      <NarrationButton lang="es" text="Segunda pregunta" />
    </>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Read aloud" }));
  fireEvent.click(screen.getByRole("button", { name: "Leer en voz alta" }));
  expect(cancel).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("button", { name: "Read aloud" })).toBeEnabled();
  expect(screen.getByRole("button", { name: "Detener lectura" })).toBeEnabled();
  expect(speak.mock.calls[1]![0]).toMatchObject({ lang: "es-ES", text: "Segunda pregunta" });
  unmount();
  expect(cancel).toHaveBeenCalledTimes(2);
});

it("shows three expandable projects with materials and steps", () => {
  const { container } = render(
    <ProgressProvider>
      <HandsOnProjects />
    </ProgressProvider>,
  );
  const projects = container.querySelectorAll("details");
  expect(projects).toHaveLength(3);
  for (const project of projects) {
    expect(project.querySelectorAll("ul > li").length).toBeGreaterThanOrEqual(3);
    expect(project.querySelectorAll("ol > li")).toHaveLength(3);
  }
});
