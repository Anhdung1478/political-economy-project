import { cx } from './cx';

/** Single unified open-palm contour (thumb + four fingers + rounded palm base) so dashed and solid strokes never cross inside the hand. */
const PALM_PATH = [
  'M 40 107',
  'C 29 103 22 95 16 83',
  'L 10 70',
  'A 7.5 7.5 0 0 1 23 62',
  'L 31 74',
  'L 31 31 A 7.5 7.5 0 0 1 46 31 L 46 58',
  'L 48 19 A 7.5 7.5 0 0 1 63 19 L 63 58',
  'L 65 24 A 7.5 7.5 0 0 1 80 24 L 80 61',
  'L 82 37 A 7 7 0 0 1 96 37 L 96 81',
  'C 96 97 86 107 72 107',
  'Z',
].join(' ');

const Spark = ({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) => (
  <path
    className="hand__spark"
    d={`M${x} ${y - s}Q${x + s * 0.18} ${y - s * 0.18} ${x + s} ${y}Q${x + s * 0.18} ${y + s * 0.18} ${x} ${y + s}Q${x - s * 0.18} ${y + s * 0.18} ${x - s} ${y}Q${x - s * 0.18} ${y - s * 0.18} ${x} ${y - s}Z`}
    fill={fill}
  />
);

interface HandProps { size?: number; float?: boolean; className?: string; title?: string }

/** The invisible hand: an airy translucent palm with a clean dashed contour, separated cuff and sparkles. */
export function InvisibleHand({ size = 160, float, className, title = 'Bàn tay vô hình' }: HandProps) {
  return (
    <svg className={cx('hand', float && 'hand--float', className)} width={size} height={size * 1.25} viewBox="0 0 120 150" role="img" aria-label={title}>
      <path d={PALM_PATH} fill="var(--matcha-soft)" stroke="var(--matcha-deep)" strokeWidth="3.5" strokeDasharray="6 5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 84 Q60 76 78 85" fill="none" stroke="var(--matcha-deep)" strokeWidth="2.4" strokeDasharray="4 4" strokeLinecap="round" opacity="0.55" />
      <rect x="35" y="114" width="52" height="24" rx="7" fill="var(--matcha-soft)" fillOpacity="0.65" stroke="var(--matcha-deep)" strokeWidth="3.5" strokeDasharray="6 5" />
      <Spark x={10} y={24} s={9} fill="var(--matcha)" />
      <Spark x={108} y={16} s={7} fill="var(--tea)" />
      <Spark x={110} y={96} s={8} fill="var(--matcha)" />
    </svg>
  );
}

/** The visible hand: a crisp caramel glove with finger seams and an official star cuff. */
export function VisibleHand({ size = 160, float, className, title = 'Bàn tay hữu hình' }: HandProps) {
  return (
    <svg className={cx('hand', float && 'hand--float', className)} width={size} height={size * 1.25} viewBox="0 0 120 150" role="img" aria-label={title}>
      <path d={PALM_PATH} fill="var(--caramel)" stroke="var(--ink)" strokeWidth="4.2" strokeLinejoin="round" />
      <path d="M36 96 C48 102 74 102 86 92" fill="none" stroke="var(--caramel-deep)" strokeWidth="2.8" strokeLinecap="round" opacity="0.55" />
      <g stroke="var(--ink)" strokeWidth="3" strokeLinecap="round">
        <path d="M47 58 V66 M64 58 V66 M81 61 V68" />
      </g>
      <rect x="33" y="113" width="56" height="27" rx="7" fill="var(--paper)" stroke="var(--ink)" strokeWidth="4.2" />
      <path d="M61 117.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" fill="var(--strawberry)" stroke="var(--ink)" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}
