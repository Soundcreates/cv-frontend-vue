import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { simulationArea } from "../src/simulationArea";

vi.mock("../src/utils", () => ({ clockTick: vi.fn() }));

describe("simulationArea.changeClockTime", () => {
  beforeEach(() => {
    simulationArea.changeClockTime(500);
  });

  afterEach(() => {
    if (simulationArea.ClockInterval !== null) {
      clearInterval(simulationArea.ClockInterval);
    }
    simulationArea.ClockInterval = null;
    simulationArea.timePeriod = 500;
  });

  it.each([Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, 49, "abc", "", null])(
    "keeps the previous clock period when the new value is invalid (%s)",
    (value) => {
      const previousInterval = simulationArea.ClockInterval;

      simulationArea.changeClockTime(value);

      expect(simulationArea.timePeriod).toBe(500);
      expect(simulationArea.ClockInterval).toBe(previousInterval);
    },
  );

  it("accepts the minimum clock period", () => {
    simulationArea.changeClockTime(50);

    expect(simulationArea.timePeriod).toBe(50);
  });

  it("normalizes a numeric prompt string before scheduling the clock", () => {
    const previousInterval = simulationArea.ClockInterval;

    simulationArea.changeClockTime("750");

    expect(simulationArea.timePeriod).toBe(750);
    expect(simulationArea.ClockInterval).not.toBe(previousInterval);
  });
});
