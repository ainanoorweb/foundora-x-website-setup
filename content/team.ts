import { z } from "zod";
import { teamSchema } from "@/lib/schemas";

/** TEAM. All PLACEHOLDERS: replace with real people, photos (same background style) and bios. */
const ph = { photo: null, placeholder: true, socials: [{ label: "LinkedIn", href: "#" }] };

export const team = z.array(teamSchema).parse([
  { ...ph, name: "[Founder name]", role: "Founder", group: "founders", quote: "[A short founder's note about why Foundora X exists and what we promise every founder who works with us.]", funFact: "", bio: "[2–3 line bio.]", order: 1 },
  { ...ph, name: "[Co-founder name]", role: "Co-founder", group: "founders", quote: "[Short quote.]", funFact: "", bio: "[2–3 line bio.]", order: 2 },
  { ...ph, name: "[CEO name]", role: "Chief Executive Officer", group: "leadership", quote: "[Short quote.]", funFact: "[Fun fact]", bio: "[2–3 line bio.]", order: 3 },
  { ...ph, name: "[Head of Network]", role: "Head of Network & Sourcing", group: "leadership", quote: "[Short quote.]", funFact: "[Fun fact]", bio: "[Bio.]", order: 4 },
  { ...ph, name: "[Head of Digital]", role: "Head of Digital", group: "leadership", quote: "[Short quote.]", funFact: "[Fun fact]", bio: "[Bio.]", order: 5 },
  { ...ph, name: "[Team member]", role: "Brand Designer", group: "team", quote: "[Short quote.]", funFact: "[Fun fact]", bio: "", order: 6 },
  { ...ph, name: "[Team member]", role: "Web Developer", group: "team", quote: "[Short quote.]", funFact: "[Fun fact]", bio: "", order: 7 },
  { ...ph, name: "[Team member]", role: "Performance Marketer", group: "team", quote: "[Short quote.]", funFact: "[Fun fact]", bio: "", order: 8 },
  { ...ph, name: "[Team member]", role: "Content & Video", group: "team", quote: "[Short quote.]", funFact: "[Fun fact]", bio: "", order: 9 },
  { ...ph, name: "[Team member]", role: "Sales Manager", group: "team", quote: "[Short quote.]", funFact: "[Fun fact]", bio: "", order: 10 },
  { ...ph, name: "[Team member]", role: "Fulfilment Coordinator", group: "team", quote: "[Short quote.]", funFact: "[Fun fact]", bio: "", order: 11 },
]).sort((a, b) => a.order - b.order);

export const founder = team.find((t) => t.group === "founders");
