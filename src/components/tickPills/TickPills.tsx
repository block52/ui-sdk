import styles from "./TickPills.module.css";

export interface TickPillOption<T extends string> {
    value: T;
    label: string;
    /** Hover text explaining what ticking this option does. */
    title?: string;
}

interface TickPillsProps<T extends string> {
    /** The pills to show, left to right. An empty list renders nothing. */
    options: TickPillOption<T>[];
    /** The ticked option, or null when none is. */
    value: T | null;
    /** Told the option that was ticked, or null when the ticked one was clicked again. */
    onChange: (value: T | null) => void;
    /** Accessible name of the group. */
    label: string;
    /** Smaller pills, for a tight row. */
    compact?: boolean;
}

/**
 * A row of tick-to-arm pills where at most one is ticked: clicking a pill ticks
 * it (unticking any other), clicking the ticked pill unticks it. Unlike a radio
 * group, "none" is a normal state. The poker apps use it for the pre-action bar
 * (Check/Fold, Call Any, ...), where the app decides which options apply.
 */
function TickPills<T extends string>({ options, value, onChange, label, compact }: TickPillsProps<T>) {
    if (options.length === 0) return null;

    return (
        <div className={styles.group} role="group" aria-label={label}>
            {options.map(option => {
                const on = option.value === value;
                const classes = [styles.pill, on ? styles.on : "", compact === true ? styles.compact : ""].filter(c => c !== "").join(" ");
                return (
                    <button
                        key={option.value}
                        type="button"
                        role="checkbox"
                        aria-checked={on}
                        className={classes}
                        title={option.title}
                        onClick={() => onChange(on ? null : option.value)}
                    >
                        <span className={styles.box} aria-hidden="true">
                            {on ? "✓" : ""}
                        </span>
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}

export default TickPills;
