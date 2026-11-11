export type Service = {
  name: string;
  description: string;
  points: string[];
  href: string;
  photoNote: string;
};

export const services: Service[] = [
  {
    name: "Bespoke Tailoring",
    description:
      "Every bespoke piece starts as a conversation, not a rack. A consultation sets the direction, the design is worked out together, and the garment is fitted to the body it's actually for: classic or gender-neutral, cut for the person rather than a size chart. It's appointment-based because that's what building something one piece at a time requires.",
    points: [
      "Classic or gender-neutral",
      "Designed beyond gender",
      "Appointment-based",
    ],
    href: "/bespoke",
    photoNote: "bespoke tailoring, editorial photo",
  },
  {
    name: "Streetwear",
    description:
      "Alongside the bespoke work sits a ready-to-wear side: everyday pieces released as drops rather than a standing catalogue. It's the same design language in a more accessible form, fashionable essentials made to fit a wide range of bodies, not built around one fixed silhouette.",
    points: [
      "Drop-collection stories",
      "Fashionable essentials",
      "Made to fit everybody",
    ],
    href: "/lookbook",
    photoNote: "streetwear, editorial photo",
  },
  {
    name: "Upcycled Fashion",
    description:
      "These pieces start from material that already exists (reclaimed fabric, salvaged garments, offcuts), reworked rather than replaced with something new. Because the source material is never identical twice, neither is the result: each piece is one-of-one by nature of how it's made, not as a marketing label.",
    points: ["Sustainable and one-of-a-kind", "Crafted from revived materials"],
    href: "/upcycled",
    photoNote: "upcycled piece, editorial photo",
  },
  {
    name: "Custom Projects",
    description:
      "Some work doesn't fit a standard category: a shoot, a stage look, an event, a collaboration with another creative. Custom projects start from someone else's brief rather than a collection plan, and the garment exists to serve that specific idea, however experimental it gets.",
    points: [
      "Concept-based projects",
      "Experimental and fashion-forward",
      "Handcrafted to your vision",
    ],
    href: "/custom-projects",
    photoNote: "custom project, editorial photo",
  },
];
