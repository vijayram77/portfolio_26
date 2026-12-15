"use client";

import { Home, UserRound, BriefcaseBusiness, Code2, GraduationCap, Mail } from "lucide-react";
import { Dock } from "@/components/ui/dock";

const items = [
  { id: "home", label: "Home", icon: <Home size={19} />, onClick: () => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "about", label: "About", icon: <UserRound size={19} />, onClick: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "work", label: "Projects", icon: <BriefcaseBusiness size={19} />, onClick: () => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "skills", label: "Skills", icon: <Code2 size={19} />, onClick: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "experience", label: "Experience", icon: <GraduationCap size={19} />, onClick: () => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "contact", label: "Contact", icon: <Mail size={19} />, onClick: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
];

export function PortfolioDock() {
  return <Dock items={items} ariaLabel="Portfolio section navigation" className="portfolio-dock" colors={{ surface: "var(--surface)", highlight: "var(--accent)", item: "transparent", icon: "var(--text)", focusRing: "var(--accent)" }} layout={{ height: 58, padding: 7, gap: 6, radius: 22, itemRadius: 15, iconScale: .48 }} baseSize={42} maxSize={58} influence={150} />;
}
