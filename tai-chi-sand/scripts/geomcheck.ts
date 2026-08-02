// Geometry sanity checker for the Tai Chi figure — mirrors FigureSvg math exactly.
// Run: npx tsx scripts/geomcheck.ts
import { LESSONS } from '../lib/domain/lessons';

const CX = 160,
  SHOULDER_Y = 112,
  SHOULDER_HALF = 15,
  UPPER_ARM = 31,
  FORE_ARM = 29;
const HIP_Y = 186,
  HIP_HALF = 15,
  THIGH = 44,
  SHIN = 42;

const rot = (x: number, y: number, cx: number, cy: number, deg: number) => {
  const r = (deg * Math.PI) / 180,
    c = Math.cos(r),
    s = Math.sin(r);
  return { x: cx + (x - cx) * c - (y - cy) * s, y: cy + (x - cx) * s + (y - cy) * c };
};

function arm(shoulder: number, elbow: number, side: 'L' | 'R') {
  const sx = side === 'L' ? CX - SHOULDER_HALF : CX + SHOULDER_HALF;
  const a = side === 'L' ? shoulder : -shoulder;
  const b = side === 'L' ? -elbow : elbow;
  const elbowPt = rot(sx, SHOULDER_Y + UPPER_ARM, sx, SHOULDER_Y, a);
  const hand = rot(sx, SHOULDER_Y + UPPER_ARM + FORE_ARM, sx, SHOULDER_Y, a);
  const hand2 = rot(hand.x, hand.y, elbowPt.x, elbowPt.y, b);
  return { hand: hand2 };
}

function leg(hip: number, knee: number, side: 'L' | 'R') {
  const hx = side === 'L' ? CX - HIP_HALF : CX + HIP_HALF;
  const a = side === 'L' ? hip : -hip;
  const b = side === 'L' ? knee : -knee;
  const kneePt = rot(hx, HIP_Y + THIGH, hx, HIP_Y, a);
  const foot = rot(hx, HIP_Y + THIGH + SHIN, hx, HIP_Y, a);
  const foot2 = rot(foot.x, foot.y, kneePt.x, kneePt.y, b);
  return { foot: foot2 };
}

let failures = 0;
const check = (cond: boolean, msg: string) => {
  if (!cond) {
    failures += 1;
    console.log('  FAIL: ' + msg);
  }
};

for (const lesson of LESSONS) {
  console.log(`\n=== ${lesson.slug} ===`);
  lesson.keyframes.forEach((kf, i) => {
    const { shoulderL, shoulderR, elbowL, elbowR, hipL, hipR, kneeL, kneeR } = kf.pose;
    const L = arm(shoulderL, elbowL, 'L');
    const R = arm(shoulderR, elbowR, 'R');
    const FL = leg(hipL, kneeL, 'L');
    const FR = leg(hipR, kneeR, 'R');
    const pts = [L.hand, R.hand, FL.foot, FR.foot];
    const f = (p: { x: number; y: number }) => `(${p.x.toFixed(0)},${p.y.toFixed(0)})`;
    console.log(
      `  [${i}] ${kf.label.padEnd(28)} LH=${f(L.hand)} RH=${f(R.hand)} LF=${f(FL.foot)} RF=${f(FR.foot)}`,
    );
    for (const p of pts) {
      check(Number.isFinite(p.x) && Number.isFinite(p.y), `${lesson.slug}[${i}] finite`);
      check(p.x > 20 && p.x < 300, `${lesson.slug}[${i}] x in bounds: ${p.x.toFixed(1)}`);
      check(p.y > 10 && p.y < 395, `${lesson.slug}[${i}] y in bounds: ${p.y.toFixed(1)}`);
    }
    // hands should never cross far past the opposite shoulder (arms stay on their own side-ish)
    check(L.hand.x < CX + 40, `${lesson.slug}[${i}] left hand not far past center`);
    check(R.hand.x > CX - 40, `${lesson.slug}[${i}] right hand not far past center`);
  });
}

console.log(failures === 0 ? '\nGEOMETRY OK' : `\nGEOMETRY FAILURES: ${failures}`);
process.exit(failures === 0 ? 0 : 1);
