import { describe, expect, it } from "vitest";
import { agoParts, timeAgo } from "./timeAgo";

const NOW = Date.parse("2026-12-16T12:00:00Z");
const before = (seconds: number) => NOW - seconds * 1000;

describe("timeAgo", () => {
    it("words each span", () => {
        expect(timeAgo(before(0), NOW)).toBe("just now");
        expect(timeAgo(before(4), NOW)).toBe("just now");
        expect(timeAgo(before(5), NOW)).toBe("5s ago");
        expect(timeAgo(before(59), NOW)).toBe("59s ago");
        expect(timeAgo(before(60), NOW)).toBe("1m ago");
        expect(timeAgo(before(3599), NOW)).toBe("59m ago");
        expect(timeAgo(before(3600), NOW)).toBe("1h ago");
        expect(timeAgo(before(86399), NOW)).toBe("23h ago");
        expect(timeAgo(before(86400), NOW)).toBe("1d ago");
        expect(timeAgo(before(86400 * 40), NOW)).toBe("40d ago");
    });

    it("rounds down, so it never says more time has passed than has", () => {
        expect(timeAgo(before(119), NOW)).toBe("1m ago");
        expect(timeAgo(before(7199), NOW)).toBe("1h ago");
    });

    it("can skip the seconds", () => {
        expect(timeAgo(before(45), NOW, 60)).toBe("just now");
        expect(timeAgo(before(61), NOW, 60)).toBe("1m ago");
    });

    it("reads an ISO string and a Date as well as milliseconds", () => {
        expect(timeAgo("2026-12-16T11:57:00Z", NOW)).toBe("3m ago");
        expect(timeAgo(new Date(before(7200)), new Date(NOW))).toBe("2h ago");
    });

    it("says just now for the future and for a moment it cannot read", () => {
        expect(timeAgo(NOW + 60_000, NOW)).toBe("just now");
        expect(timeAgo("not a date", NOW)).toBe("just now");
    });
});

describe("agoParts", () => {
    it("gives the unit and count for an app to word itself", () => {
        expect(agoParts(before(2), NOW)).toEqual({ unit: "now", n: 0 });
        expect(agoParts(before(12), NOW)).toEqual({ unit: "s", n: 12 });
        expect(agoParts(before(200), NOW)).toEqual({ unit: "m", n: 3 });
        expect(agoParts(before(7300), NOW)).toEqual({ unit: "h", n: 2 });
        expect(agoParts(before(86400 * 4 + 5), NOW)).toEqual({ unit: "d", n: 4 });
    });
});
