/**
 * The start and end of a long value with a separator between: "b521rg…fj9p". For where a wallet address, hash or id
 * cannot be shown in full (a seat pill, a toast); keep the full value one click away.
 *
 * A value that is not longer than what would be kept comes back whole, so a short id is never doubled up
 * ("abc" is "abc", not "abc…abc"). Nothing (null, undefined, "") comes back as "".
 */
export function truncateMiddle(value: string | null | undefined, startChars: number, endChars: number, separator = "…"): string {
    if (value === null || value === undefined || value === "") return "";
    if (value.length <= startChars + endChars) return value;
    return `${value.slice(0, startChars)}${separator}${endChars > 0 ? value.slice(-endChars) : ""}`;
}
