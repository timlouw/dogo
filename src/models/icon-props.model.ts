import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement> & {
  filled?: boolean;
  size?: number;
};