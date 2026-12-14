import type { ReactNode } from "react";

type PixelIconProps = {
  className?: string;
};

function PixelIcon({
  className,
  children,
}: PixelIconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      focusable="false"
      shapeRendering="crispEdges"
      className={className}
    >
      {children}
    </svg>
  );
}

export function PixelPlay({ className }: PixelIconProps) {
  return (
    <PixelIcon className={className}>
      <path fill="currentColor" d="M5 3l7 5-7 5V3z" />
    </PixelIcon>
  );
}

export function PixelHeart({ className }: PixelIconProps) {
  return (
    <PixelIcon className={className}>
      <path
        fill="currentColor"
        d="M8 14 3 9C1.5 7.5 1.5 5 3.5 4 5 3.5 6.5 4.5 8 6c1.5-1.5 3-2.5 4.5-2 2 .5 2 3.5 .5 5L8 14z"
      />
    </PixelIcon>
  );
}

export function PixelStar({ className }: PixelIconProps) {
  return (
    <PixelIcon className={className}>
      <path
        fill="currentColor"
        d="M8 2l1.8 3.6L14 6l-3 2.9.7 4.1L8 11.2 4.3 13l.7-4.1L2 6l4.2-.4L8 2z"
      />
    </PixelIcon>
  );
}

export function PixelCart({ className }: PixelIconProps) {
  return (
    <PixelIcon className={className}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M2 4h4l1 1h7v8H2V4zM4 7h8v1H4z"
      />
    </PixelIcon>
  );
}

export function PixelSearch({ className }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      focusable="false"
      className={className}
    >
      <rect
        x="3"
        y="3"
        width="9"
        height="9"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <line
        x1="11"
        y1="11"
        x2="14"
        y2="14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function PixelSignal({ className }: PixelIconProps) {
  return (
    <PixelIcon className={className}>
      <rect x="2" y="9" width="2" height="4" fill="currentColor" />
      <rect x="5" y="7" width="2" height="6" fill="currentColor" />
      <rect x="8" y="5" width="2" height="8" fill="currentColor" />
      <rect x="11" y="6" width="1" height="2" fill="currentColor" />
      <rect x="1" y="12" width="12" height="1" fill="currentColor" />
    </PixelIcon>
  );
}
