export const socials = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/dayioglu/",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/dayioglupetrol/?hl=tr",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/dayioglugroup/",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCIXHLFZJUkM___uxhtQJkqA/videos",
  },
  {
    id: "x",
    label: "X",
    href: "https://twitter.com/dayioglupetrol",
  },
] as const;

export type SocialId = (typeof socials)[number]["id"];
