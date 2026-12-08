import {
  BookOpen,
  CirclePlay,
  GraduationCap,
  HeartHandshake,
  MessageSquareQuote,
  Route,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export type NavLink = { label: string; href: string; icon: LucideIcon };

export const navLinks: NavLink[] = [
  { label: "About", href: "#about", icon: UserRound },
  { label: "Journey", href: "#journey", icon: Route },
  { label: "Shakti Academy", href: "#academy", icon: GraduationCap },
  { label: "What I teach", href: "#teaching", icon: BookOpen },
  { label: "Free lessons", href: "#lessons", icon: CirclePlay },
  { label: "Students say", href: "#testimonials", icon: MessageSquareQuote },
  { label: "Giving back", href: "#giving-back", icon: HeartHandshake },
];
