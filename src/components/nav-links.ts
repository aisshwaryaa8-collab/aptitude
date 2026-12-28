export const links = [
  { href: "/", label: "Home" },
  { href: "/topics", label: "Topics" },
  { href: "/progress", label: "Progress" },
] as const;

export const isCurrent = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));
