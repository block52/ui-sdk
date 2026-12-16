import { describe, expect, it } from "vitest";
import { truncateMiddle } from "./truncateMiddle";

describe("truncateMiddle", () => {
    it("keeps the start and the end", () => {
        expect(truncateMiddle("b521rg9q8h7j6k5fj9p", 6, 4)).toBe("b521rg…fj9p");
        expect(truncateMiddle("0x4586811f4b94af11e9a36590af48490a", 10, 6, "...")).toBe("0x4586811f...48490a");
    });

    it("returns a value whole when there is nothing to cut", () => {
        expect(truncateMiddle("abc", 6, 4)).toBe("abc");
        expect(truncateMiddle("0123456789", 6, 4)).toBe("0123456789");
        expect(truncateMiddle("0123456789a", 6, 4)).toBe("012345…789a");
    });

    it("can keep only the start", () => {
        expect(truncateMiddle("0x4586811f4b94", 6, 0)).toBe("0x4586…");
    });

    it("returns nothing for nothing", () => {
        expect(truncateMiddle(null, 6, 4)).toBe("");
        expect(truncateMiddle(undefined, 6, 4)).toBe("");
        expect(truncateMiddle("", 6, 4)).toBe("");
    });
});
