// Charts entry ("@block52/ui-sdk/charts"): the dependency-free SVG chart kit shared by the website and the Circle
// console. Its layout uses Tailwind utility classes, so the consuming app must run Tailwind and list this package's
// dist in its `content` (see README). Kept out of the main barrel so apps without Tailwind never load it.

export { BarChart, CHART, ChartSwitch, Donut, Gauge, HeatGrid, ProgressBar, ShareBar, Sparkline, TrendChart, useChartStyle, useCountUp } from "./charts/Charts";
export type { ChartLevel, ChartStyle, Point, Slice } from "./charts/Charts";
export {
    areaPath,
    cardShare,
    changePct,
    changeText,
    changeTone,
    donutArcs,
    hourLabel,
    isFlat,
    labelEvery,
    peakCell,
    smoothPath,
    ticksFor,
    tipShift
} from "./charts/chartMath";
