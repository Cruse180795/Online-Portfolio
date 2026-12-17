/* Icon Type */
import type { IconComponent } from "../types";

/* Icon imports */
import GitHubIcon from "../components/icons/GitHubIcon";
import FrontendMentorIcon from "../components/icons/FrontendMentorIcon";
import TwitterIcon from "../components/icons/TwitterIcon";
import LinkedInIcon from "../components/icons/LinkedInIcon";

/* Accent Type  */
import type { Accent } from "../types";

/* Social Link Interface */
export interface SocialLink {
  name: string;
  href: string;
  username?: string;
  icon: IconComponent;
  accent: Accent;
}

export const socials: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/Cruse180795",
    username: "@Cruse180795",
    icon: GitHubIcon,
    accent: "purple",
  },
  {
    name: "Frontend Mentor",
    href: "https://www.frontendmentor.io/profile/Cruse180795",
    username: "@Cruse180795",
    icon: FrontendMentorIcon,
    accent: "orange",
  },

  {
    name: "Twitter / X",
    href: "https://x.com/Cruse180795",
    username: "@Cruse180795",
    icon: TwitterIcon,
    accent: "pink",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ryancruse1807/",
    username: "Ryan Cruse",
    icon: LinkedInIcon,
    accent: "cyan",
  },
];
