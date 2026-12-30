import { useEffect, useRef } from "react";

/** Default settle time before the action fires, so it never acts on a half-applied state. */
export const AUTO_ACTION_DELAY_MS = 500;

/**
 * "Latch, wait, fire once": the core of an action an app takes for the user when
 * a condition comes true (the poker apps' automatic fold, show, muck and armed
 * pre-action all run on it).
 *
 * While `shouldArm` is true and the latch is open, it latches and starts the
 * settle timer; `fire` runs once when the timer elapses. The latch reopens when
 * `shouldReset` is true (the opportunity passed), so the next one fires again.
 *
 *   - `fire` is read through a ref. A caller passing a fresh closure on every
 *     render can neither restart nor cancel the timer, and the closure that runs
 *     is the latest one, so it sees the state at fire time.
 *   - A timer cancelled BEFORE it fired reopens the latch. If `shouldArm` drops
 *     and comes back inside the settle window, the hook re-arms instead of
 *     staying wedged.
 *
 * `fire` returns false to say "I did not act after all" (conditions changed
 * during the settle window), which also reopens the latch.
 */
export function useLatchedDelay(shouldArm: boolean, shouldReset: boolean, fire: () => boolean, delayMs: number = AUTO_ACTION_DELAY_MS): void {
    const latchedRef = useRef<boolean>(false);
    const fireRef = useRef(fire);
    useEffect(() => {
        fireRef.current = fire;
    });

    useEffect(() => {
        if (shouldArm && !latchedRef.current) {
            latchedRef.current = true;
            let fired = false;
            const timeoutId = setTimeout(() => {
                fired = true;
                if (!fireRef.current()) {
                    latchedRef.current = false;
                }
            }, delayMs);
            return () => {
                clearTimeout(timeoutId);
                if (!fired) {
                    latchedRef.current = false;
                }
            };
        }

        if (shouldReset) {
            latchedRef.current = false;
        }
    }, [shouldArm, shouldReset, delayMs]);
}
