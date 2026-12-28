export const links = [
  { href: "/", label: "Home" },
  { href: "/topics", label: "Topics" },
  { href: "/solve", label: "Solve" },
  { href: "/progress", label: "Progress" },
] as const;

export const isCurrent = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href) || (href === "/topics" && path.startsWith("/ai/")));
