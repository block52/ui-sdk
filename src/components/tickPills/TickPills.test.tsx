// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import TickPills from "./TickPills";

const OPTIONS = [
    { value: "a", label: "Alpha", title: "Picks alpha" },
    { value: "b", label: "Beta" }
];

describe("TickPills", () => {
    afterEach(() => cleanup());

    it("renders one checkbox pill per option inside a named group", () => {
        render(<TickPills label="Pick one" options={OPTIONS} value={null} onChange={() => undefined} />);
        expect(screen.getByRole("group", { name: "Pick one" })).toBeTruthy();
        expect(screen.getAllByRole("checkbox")).toHaveLength(2);
        expect(screen.getByRole("checkbox", { name: "Alpha" }).getAttribute("title")).toBe("Picks alpha");
    });

    it("marks only the ticked option as checked", () => {
        render(<TickPills label="Pick one" options={OPTIONS} value="b" onChange={() => undefined} />);
        expect(screen.getByRole("checkbox", { name: "Beta" }).getAttribute("aria-checked")).toBe("true");
        expect(screen.getByRole("checkbox", { name: "Alpha" }).getAttribute("aria-checked")).toBe("false");
    });

    it("reports the clicked option", () => {
        const onChange = vi.fn();
        render(<TickPills label="Pick one" options={OPTIONS} value="b" onChange={onChange} />);
        fireEvent.click(screen.getByRole("checkbox", { name: "Alpha" }));
        expect(onChange).toHaveBeenCalledWith("a");
    });

    it("reports null when the ticked option is clicked again", () => {
        const onChange = vi.fn();
        render(<TickPills label="Pick one" options={OPTIONS} value="b" onChange={onChange} />);
        fireEvent.click(screen.getByRole("checkbox", { name: "Beta" }));
        expect(onChange).toHaveBeenCalledWith(null);
    });

    it("renders nothing without options", () => {
        const { container } = render(<TickPills label="Pick one" options={[]} value={null} onChange={() => undefined} />);
        expect(container.firstChild).toBeNull();
    });
});
