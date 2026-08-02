import type { SVGProps } from 'react';
import type { Pose } from '@/lib/domain/types';

/**
 * The stylized Tai Chi figure — original code-drawn artwork.
 * Renders a fixed set of joint groups rotated around pivots (pure math, no assets).
 * The same component powers the animated player and static lesson thumbnails.
 */

const CX = 160;
const SHOULDER_Y = 112;
const SHOULDER_HALF = 15;
const UPPER_ARM = 31;
const FORE_ARM = 29;
const HIP_Y = 186;
const HIP_HALF = 15;
const THIGH = 44;
const SHIN = 42;
const NECK_Y = 90;

interface FigureSvgProps {
  pose: Pose;
  className?: string;
  label?: string;
  decorative?: boolean;
  showScene?: boolean;
  svgProps?: SVGProps<SVGSVGElement>;
}

export function FigureSvg({
  pose,
  className,
  label,
  decorative = false,
  showScene = true,
  svgProps,
}: FigureSvgProps) {
  const shift = Math.round(pose.weight * 15);

  const shoulderLx = CX - SHOULDER_HALF;
  const shoulderRx = CX + SHOULDER_HALF;
  const hipLx = CX - HIP_HALF;
  const hipRx = CX + HIP_HALF;

  return (
    <svg
      viewBox="0 0 320 400"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : (label ?? 'A stylized Tai Chi figure demonstrating the move')}
      aria-hidden={decorative || undefined}
      className={className}
      {...svgProps}
    >
      {/* scene: aura, sand mound, ripples, stones */}
      {showScene && (
        <g aria-hidden="true">
          <circle cx={CX} cy={200} r={150} fill="var(--fig-aura)" />
          <ellipse cx={CX} cy={308} rx={122} ry={34} fill="var(--fig-sand)" />
          <ellipse cx={CX} cy={308} rx={92} ry={24} fill="var(--fig-sand-deep)" />
          <ellipse
            cx={CX}
            cy={308}
            rx={70}
            ry={18}
            fill="none"
            stroke="var(--fig-ripple)"
            strokeWidth="1.6"
            className="tcs-ripple"
          />
          <ellipse
            cx={CX}
            cy={308}
            rx={70}
            ry={18}
            fill="none"
            stroke="var(--fig-ripple)"
            strokeWidth="1.6"
            className="tcs-ripple tcs-ripple-2"
          />
          <ellipse
            cx={CX}
            cy={308}
            rx={70}
            ry={18}
            fill="none"
            stroke="var(--fig-ripple)"
            strokeWidth="1.6"
            className="tcs-ripple tcs-ripple-3"
          />
          {/* weight stone — slides with the weight shift */}
          <circle cx={CX + shift * 2.1} cy={334} r={6} fill="var(--fig-accent)" opacity="0.9" />
          <circle cx={CX - 96} cy={344} r={3} fill="var(--fig-ripple)" opacity="0.6" />
          <circle cx={CX + 88} cy={350} r={2.4} fill="var(--fig-ripple)" opacity="0.5" />
          <circle cx={CX + 30} cy={356} r={2} fill="var(--fig-ripple)" opacity="0.45" />
          <circle cx={CX - 44} cy={352} r={2.6} fill="var(--fig-ripple)" opacity="0.5" />
        </g>
      )}

      {/* body group: weight shift applied to the upper body */}
      <g transform={`translate(${shift} 0)`}>
        {/* legs (anchored to ground, inside shift so stance glides subtly) */}
        <g transform={`rotate(${-pose.hipR} ${hipRx} ${HIP_Y})`}>
          <line
            x1={hipRx}
            y1={HIP_Y}
            x2={hipRx}
            y2={HIP_Y + THIGH}
            stroke="var(--fig-ink)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <g transform={`rotate(${-pose.kneeR} ${hipRx} ${HIP_Y + THIGH})`}>
            <line
              x1={hipRx}
              y1={HIP_Y + THIGH}
              x2={hipRx}
              y2={HIP_Y + THIGH + SHIN}
              stroke="var(--fig-ink)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <ellipse cx={hipRx} cy={HIP_Y + THIGH + SHIN + 4} rx={11} ry={5.5} fill="var(--fig-ink)" />
          </g>
        </g>
        <g transform={`rotate(${pose.hipL} ${hipLx} ${HIP_Y})`}>
          <line
            x1={hipLx}
            y1={HIP_Y}
            x2={hipLx}
            y2={HIP_Y + THIGH}
            stroke="var(--fig-ink)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <g transform={`rotate(${pose.kneeL} ${hipLx} ${HIP_Y + THIGH})`}>
            <line
              x1={hipLx}
              y1={HIP_Y + THIGH}
              x2={hipLx}
              y2={HIP_Y + THIGH + SHIN}
              stroke="var(--fig-ink)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <ellipse cx={hipLx} cy={HIP_Y + THIGH + SHIN + 4} rx={11} ry={5.5} fill="var(--fig-ink)" />
          </g>
        </g>

        {/* torso + head + arms */}
        <g transform={`rotate(${pose.torsoLean} ${CX} ${HIP_Y})`}>
          <line
            x1={CX}
            y1={NECK_Y}
            x2={CX}
            y2={HIP_Y}
            stroke="var(--fig-ink)"
            strokeWidth="13"
            strokeLinecap="round"
          />
          {/* head */}
          <g transform={`rotate(${pose.headTilt} ${CX} ${NECK_Y})`}>
            <circle cx={CX} cy={66} r={22} fill="var(--fig-ink)" />
            <circle cx={CX} cy={42} r={7} fill="var(--fig-ink)" />
          </g>

          {/* left arm */}
          <g transform={`rotate(${pose.shoulderL} ${shoulderLx} ${SHOULDER_Y})`}>
            <line
              x1={shoulderLx}
              y1={SHOULDER_Y}
              x2={shoulderLx}
              y2={SHOULDER_Y + UPPER_ARM}
              stroke="var(--fig-ink)"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
            <g transform={`rotate(${-pose.elbowL} ${shoulderLx} ${SHOULDER_Y + UPPER_ARM})`}>
              <line
                x1={shoulderLx}
                y1={SHOULDER_Y + UPPER_ARM}
                x2={shoulderLx}
                y2={SHOULDER_Y + UPPER_ARM + FORE_ARM}
                stroke="var(--fig-ink)"
                strokeWidth="9.5"
                strokeLinecap="round"
              />
              <circle cx={shoulderLx} cy={SHOULDER_Y + UPPER_ARM + FORE_ARM} r={5.5} fill="var(--fig-hand)" />
            </g>
          </g>

          {/* right arm */}
          <g transform={`rotate(${-pose.shoulderR} ${shoulderRx} ${SHOULDER_Y})`}>
            <line
              x1={shoulderRx}
              y1={SHOULDER_Y}
              x2={shoulderRx}
              y2={SHOULDER_Y + UPPER_ARM}
              stroke="var(--fig-ink)"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
            <g transform={`rotate(${pose.elbowR} ${shoulderRx} ${SHOULDER_Y + UPPER_ARM})`}>
              <line
                x1={shoulderRx}
                y1={SHOULDER_Y + UPPER_ARM}
                x2={shoulderRx}
                y2={SHOULDER_Y + UPPER_ARM + FORE_ARM}
                stroke="var(--fig-ink)"
                strokeWidth="9.5"
                strokeLinecap="round"
              />
              <circle cx={shoulderRx} cy={SHOULDER_Y + UPPER_ARM + FORE_ARM} r={5.5} fill="var(--fig-hand)" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
