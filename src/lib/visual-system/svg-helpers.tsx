import type { ReactNode } from "react";
import { trajectoryGradientStops } from "./tokens";

type SvgDefsProps = {
  idPrefix?: string;
};

/** Shared SVG defs for trajectory arrows and spectrum gradients. Mount once per illustration root. */
export function VisualSvgDefs({ idPrefix = "vs" }: SvgDefsProps) {
  const gradId = `${idPrefix}-trajectory`;
  const arrowId = `${idPrefix}-arrow`;

  return (
    <defs>
      <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
        {trajectoryGradientStops.map((stop) => (
          <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} stopOpacity="0.55" />
        ))}
      </linearGradient>
      <marker
        id={arrowId}
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="4"
        orient="auto"
        markerUnits="strokeWidth"
      >
        <path d="M0,0 L8,4 L0,8 Z" fill={`url(#${gradId})`} opacity="0.7" />
      </marker>
    </defs>
  );
}

type TrajectoryPathProps = {
  idPrefix?: string;
  d: string;
  className?: string;
  strokeWidth?: number;
  dashed?: boolean;
};

export function TrajectoryPath({
  idPrefix = "vs",
  d,
  className,
  strokeWidth = 1.75,
  dashed = false,
}: TrajectoryPathProps) {
  const gradId = `${idPrefix}-trajectory`;
  const arrowId = `${idPrefix}-arrow`;

  return (
    <path
      d={d}
      fill="none"
      stroke={`url(#${gradId})`}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dashed ? "5 4" : undefined}
      markerEnd={`url(#${arrowId})`}
      className={className}
    />
  );
}

type SvgRootProps = {
  children: ReactNode;
  className?: string;
  viewBox?: string;
  idPrefix?: string;
  preserveAspectRatio?: string;
};

export function VisualSvgRoot({
  children,
  className,
  viewBox = "0 0 100 24",
  idPrefix = "vs",
  preserveAspectRatio = "xMidYMid meet",
}: SvgRootProps) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <VisualSvgDefs idPrefix={idPrefix} />
      {children}
    </svg>
  );
}
