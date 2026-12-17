/* Accent Colors For Different Social Media Platforms */
export const accentStyles = {
  cyan: {
    card: "hover:border-dracula-cyan hover:shadow-neon-cyan",
    iconWrapper: "bg-dracula-cyan/10 text-dracula-cyan",
    hoverText: "group-hover:text-dracula-cyan",
    externalLinkWrapper:
      "bg-dracula-comment/10 text-dracula-comment group-hover:bg-dracula-cyan/10 group-hover:text-dracula-cyan",
  },
  purple: {
    card: "hover:border-dracula-purple hover:shadow-neon-purple",
    iconWrapper: "bg-dracula-purple/10 text-dracula-purple",
    hoverText: "group-hover:text-dracula-purple",
    externalLinkWrapper:
      "bg-dracula-comment/10 text-dracula-comment group-hover:bg-dracula-purple/10 group-hover:text-dracula-purple",
  },
  pink: {
    card: "hover:border-dracula-pink hover:shadow-neon-pink",
    iconWrapper: "bg-dracula-pink/10 text-dracula-pink",
    hoverText: "group-hover:text-dracula-pink",
    externalLinkWrapper:
      "bg-dracula-comment/10 text-dracula-comment group-hover:bg-dracula-pink/10 group-hover:text-dracula-pink",
  },
  orange: {
    card: "hover:border-dracula-orange hover:shadow-neon-orange",
    iconWrapper: "bg-dracula-orange/10 text-dracula-orange",
    hoverText: "group-hover:text-dracula-orange",
    externalLinkWrapper:
      "bg-dracula-comment/10 text-dracula-comment group-hover:bg-dracula-orange/10 group-hover:text-dracula-orange",
  },
} as const;

export type Accent = keyof typeof accentStyles;
