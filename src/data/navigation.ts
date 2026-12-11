/**
 * EDIT HERE: Top navigation — `to` must match routes in `App.tsx`.
 */

import type { NavItem } from "./types";

export const navItems: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/sessions", label: "Sessions" },
  { to: "/arsenal/writing", label: "Writing" },
  { to: "/learning", label: "Learning" },
  { to: "/about", label: "About" },
  { to: "/timeline/site/index.html", label: "Timeline", external: true },
];
