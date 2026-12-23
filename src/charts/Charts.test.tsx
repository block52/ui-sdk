// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Donut, ProgressBar, TrendChart, ticksFor, useChartStyle } from "../charts";

afterEach(() => {
    cleanup();
    localStorage.clear();
});

/** The bar chart's scale: round steps from zero that always reach past the tallest (and below the lowest) bar. */
describe("ticksFor", () => {
    it("covers every bar with about three round steps", () => {
        expect(ticksFor(0, 267.58)).toEqual([0, 100, 200, 300]);
        expect(ticksFor(0, 350)).toEqual([0, 200, 400]);
        expect(ticksFor(0, 9)).toEqual([0, 5, 10]);
    });
    it("goes below zero for losses (net results)", () => {
        const t = ticksFor(-120, 80);
        expect(t[0]).toBeLessThanOrEqual(-120);
        expect(t[t.length - 1]).toBeGreaterThanOrEqual(80);
        expect(t).toContain(0);
    });
    it("still draws a scale when every value is zero", () => {
        expect(ticksFor(0, 0)).toContain(0);
    });
});

describe("charts", () => {
    const points = [
        { key: "Mon", value: 10 },
        { key: "Tue", value: 30 }
    ];

    it("says so when a trend has no data", () => {
        render(<TrendChart points={[]} />);
        expect(screen.getByText("No data for this period.")).toBeTruthy();
    });

    it("shows a trend as a table when that style is picked", () => {
        render(<TrendChart points={points} only="table" format={n => `$${n}`} />);
        expect(screen.getByText("Tue")).toBeTruthy();
        expect(screen.getByText("$30")).toBeTruthy();
    });

    it("says so when a donut has nothing to show, and lists its slices otherwise", () => {
        const { rerender } = render(<Donut slices={[]} />);
        expect(screen.getByText("Nothing yet.")).toBeTruthy();
        rerender(<Donut slices={[{ label: "Cash", value: 3, color: "#fff" }, { label: "Sit & Go", value: 1, color: "#000" }]} />);
        expect(screen.getByText("Sit & Go")).toBeTruthy();
    });

    it("shows a progress bar's share", () => {
        render(<ProgressBar value={25} max={50} label="Target" />);
        expect(screen.getByText("50%")).toBeTruthy();
    });

    it("remembers the picked chart style for every chart on the page", () => {
        function Picker({ name }: { name: string }) {
            const [style, pick] = useChartStyle();
            return (
                <button type="button" onClick={() => pick("bars")}>
                    {name}:{style}
                </button>
            );
        }
        render(
            <>
                <Picker name="a" />
                <Picker name="b" />
            </>
        );
        fireEvent.click(screen.getByText("a:wave"));
        expect(screen.getByText("a:bars")).toBeTruthy();
        expect(screen.getByText("b:bars")).toBeTruthy();
        expect(localStorage.getItem("b52.chartStyle")).toBe("bars");
    });
});
