export type AgoUnit = "now" | "s" | "m" | "h" | "d";

export interface AgoParts {
    unit: AgoUnit;
    /** Whole units, rounded down: 119 seconds is 1 minute. 0 for "now". */
    n: number;
}

/** A moment as epoch milliseconds, an ISO 8601 string or a Date. */
export type Moment = number | string | Date;

function toMs(moment: Moment): number {
    if (typeof moment === "number") return moment;
    return moment instanceof Date ? moment.getTime() : Date.parse(moment);
}

/**
 * How long ago, as a unit and a count, for an app that words it itself (another language, "under an hour ago").
 * Anything under `justNowUnderSeconds` is "now". A moment in the future, or one that cannot be read, is "now" too.
 */
export function agoParts(then: Moment, now: Moment = Date.now(), justNowUnderSeconds = 5): AgoParts {
    const seconds = Math.floor((toMs(now) - toMs(then)) / 1000);
    if (!Number.isFinite(seconds) || seconds < justNowUnderSeconds) return { unit: "now", n: 0 };
    if (seconds < 60) return { unit: "s", n: seconds };
    if (seconds < 3600) return { unit: "m", n: Math.floor(seconds / 60) };
    if (seconds < 86400) return { unit: "h", n: Math.floor(seconds / 3600) };
    return { unit: "d", n: Math.floor(seconds / 86400) };
}

/**
 * "just now", "12s ago", "3m ago", "2h ago", "4d ago". Pass `justNowUnderSeconds = 60` to skip the seconds, for a
 * label that is not refreshed every second.
 */
export function timeAgo(then: Moment, now: Moment = Date.now(), justNowUnderSeconds = 5): string {
    const { unit, n } = agoParts(then, now, justNowUnderSeconds);
    return unit === "now" ? "just now" : `${n}${unit} ago`;
}
