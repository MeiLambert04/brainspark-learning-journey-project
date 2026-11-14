import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  NatureMatch,
  BuildBalance,
  CalmColoring,
  StoryBuilder,
  PuzzlePaths,
  BreathFocus,
} from "./CalmGames";
import {
  LogicQuest,
  LOGIC_PUZZLES,
  CreateDesign,
  StrategyTrails,
  villageMove,
  START_VILLAGE,
  WordExplorer,
  ScienceLab,
  plantGrowth,
  AdventureCreator,
  ADVENTURE,
} from "./LabGames";
import { GAMES } from "./catalog";
afterEach(cleanup);
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));

describe("Calm Play: child-controlled, untimed interactions", () => {
  it("matches every pair and restarts a fresh woodland", () => {
    render(<NatureMatch />);
    for (const pair of [
      [1, 9],
      [2, 11],
      [3, 7],
      [4, 12],
      [5, 8],
      [6, 10],
    ]) {
      for (const card of pair) click(`Card ${card}: face down`);
    }
    expect(screen.getByRole("status")).toHaveTextContent("every pair");
    click("New woodland");
    expect(screen.getAllByRole("button", { name: /face down/ })).toHaveLength(12);
  });
  it("leaves mismatches visible until the child chooses to turn them over", () => {
    render(<NatureMatch />);
    click("Card 1: face down");
    click("Card 2: face down");
    expect(screen.getByRole("button", { name: "Card 3: face down" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Card 1: leaf" })).toBeVisible();
    click("Turn these over");
    expect(screen.getByRole("button", { name: "Card 1: face down" })).toBeEnabled();
  });
  it("requires wider stones underneath smaller stones and allows recovery", () => {
    render(<BuildBalance />);
    click("Tiny oval");
    click("Large oval");
    expect(screen.getByRole("status")).toHaveTextContent("wider");
    click("Undo stone");
    for (const stone of ["Large oval", "Wide oval", "Medium oval", "Small oval", "Tiny oval"])
      click(stone);
    expect(screen.getByRole("status")).toHaveTextContent("balanced tower");
  });
  it("colors shapes using keyboard and supports undo", () => {
    render(<CalmColoring />);
    click("Rose");
    const petal = screen.getByRole("button", { name: "Color petal 1" });
    fireEvent.keyDown(petal, { key: "Enter" });
    expect(petal).toHaveAttribute("fill", "#c98e89");
    click("Undo color");
    expect(petal).toHaveAttribute("fill", "#fffdf5");
  });
  it("builds a story from choices and a custom ending", () => {
    render(<StoryBuilder />);
    fireEvent.change(screen.getByLabelText("A friend"), { target: { value: "a kind turtle" } });
    fireEvent.change(screen.getByLabelText("What happened next?"), {
      target: { value: "They planted a garden." },
    });
    expect(screen.getByText(/One gentle morning/)).toHaveTextContent("a kind turtle");
    expect(screen.getByText(/One gentle morning/)).toHaveTextContent("They planted a garden.");
  });
  it("solves the picture puzzle by swapping pieces and announces completion", () => {
    render(<PuzzlePaths />);
    const tiles = [3, 1, 7, 0, 5, 2, 8, 4, 6];
    for (let i = 0; i < 9; i++) {
      if (tiles[i] === i) continue;
      const j = tiles.indexOf(i);
      click(`Position ${i + 1}, picture piece ${tiles[i]! + 1}`);
      click(`Position ${j + 1}, picture piece ${tiles[j]! + 1}`);
      [tiles[i], tiles[j]] = [tiles[j]!, tiles[i]!];
    }
    expect(screen.getByRole("status")).toHaveTextContent("picture is whole");
  });
  it("advances breathing only when the learner chooses", () => {
    render(<BreathFocus />);
    click("Begin gently");
    expect(screen.getByRole("status")).toHaveTextContent("Breathe in");
    click("Ready to breathe out");
    expect(screen.getByRole("status")).toHaveTextContent("Breathe out");
    click("Ready to breathe in");
    expect(screen.getByRole("status")).toHaveTextContent("1 quiet breath");
    click("Rest & reset");
    expect(screen.getByRole("status")).toHaveTextContent("Settle in");
  });
});

describe("Mind Lab: meaningful challenges and creative tools", () => {
  it("provides retry feedback and lets learners finish all logic clues", () => {
    render(<LogicQuest />);
    click("10");
    expect(screen.getByRole("status")).toHaveTextContent("try another");
    LOGIC_PUZZLES.forEach((p, i) => {
      click(p.answer);
      click(i === 4 ? "Open the door" : "Next clue");
    });
    expect(screen.getByText("The woodland door is open.")).toBeVisible();
  });
  it("paints and undoes an editable pixel canvas", () => {
    render(<CreateDesign />);
    click("Soft gold");
    click("Row 1, column 1: Cream");
    expect(screen.getByRole("button", { name: "Row 1, column 1: Soft gold" })).toHaveStyle({
      background: "#e0bc69",
    });
    click("Undo");
    expect(screen.getByRole("button", { name: "Row 1, column 1: Cream" })).toBeVisible();
  });
  it("conserves resources and permits a complete village plan", () => {
    let state = START_VILLAGE;
    const actions = [
      "garden",
      "garden",
      "rest",
      "gather",
      "gather",
      "gather",
      "gather",
      "home",
      "home",
      "water",
    ];
    for (const action of actions) {
      state = villageMove(state, action).state;
      expect(state.wood).toBeGreaterThanOrEqual(0);
      expect(state.food).toBeGreaterThanOrEqual(0);
    }
    expect(state).toMatchObject({ homes: 2, gardens: 2, water: 1 });
    const failed = villageMove({ ...START_VILLAGE, wood: 0 }, "home");
    expect(failed.state.turn).toBe(0);
  });
  it("can undo a strategy move", () => {
    render(<StrategyTrails />);
    click("Plant garden · 2 wood");
    expect(screen.getByText(/Village: 0\/2 homes · 1\/2 gardens/)).toBeVisible();
    click("Undo choice");
    expect(screen.getByText(/Village: 0\/2 homes · 0\/2 gardens/)).toBeVisible();
  });
  it("solves a word using individual letter tiles", () => {
    render(<WordExplorer />);
    for (const [letter, index] of [
      ["F", 3],
      ["O", 2],
      ["R", 1],
      ["E", 4],
      ["S", 5],
      ["T", 6],
    ] as const)
      click(`Letter ${letter}, tile ${index}`);
    click("Check word");
    expect(screen.getByRole("status")).toHaveTextContent("FOREST!");
    click("Next discovery");
    expect(screen.getByText("Word discovery 2 of 5")).toBeVisible();
  });
  it("compares science trials and records predictions", () => {
    expect(plantGrowth(6, 4)).toBeGreaterThan(plantGrowth(0, 4));
    expect(plantGrowth(6, 8)).toBeLessThan(plantGrowth(6, 4));
    render(<ScienceLab />);
    fireEvent.change(screen.getByLabelText("My prediction"), {
      target: { value: "More sunlight will help." },
    });
    click("Run experiment");
    fireEvent.change(screen.getByLabelText("Sunlight: 4 units"), { target: { value: "0" } });
    click("Run experiment");
    expect(screen.getAllByRole("row")).toHaveLength(3);
    expect(screen.getByRole("status")).toHaveTextContent("0 growth units");
  });
  it("reaches two different adventure endings, and supports backtracking", () => {
    render(<AdventureCreator />);
    click("Follow the stream uphill");
    click("Look for animals before moving anything");
    click("Clear a small side channel carefully");
    expect(screen.getByText("The power of gentle observation")).toBeVisible();
    click("Back one choice");
    click("Mark the spot and bring an expert");
    expect(screen.getByText("The power of working together")).toBeVisible();
  });
  it("has twelve games and no broken adventure choices", () => {
    expect(GAMES.filter((g) => g.collection === "calm")).toHaveLength(6);
    expect(GAMES.filter((g) => g.collection === "lab")).toHaveLength(6);
    for (const node of Object.values(ADVENTURE))
      for (const option of node.options) expect(ADVENTURE[option.next]).toBeDefined();
  });
});
