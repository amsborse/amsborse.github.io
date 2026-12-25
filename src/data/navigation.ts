/**
 * EDIT HERE: Top navigation — `to` must match routes in `App.tsx`.
 */

import type { NavItem } from "./types";

export const navItems: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/timeline", label: "Timeline" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/connect", label: "Connect" },
  { to: "/arsenal/writing", label: "Writing" },
  { to: "/about", label: "About" },
];
