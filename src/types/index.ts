import type { SVGProps } from "react";

/* Icon Type */
type IconComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;

/* Icon Props Type */
export type IconProps = SVGProps<SVGSVGElement>;

/* Social Link Interface */
export interface SocialLink {
  name: string;
  href: string;
  icon: IconComponent;
}
