export type Promotion = {
  title: string;
  eyebrow: string;
  description: string;
  value: string;
};

export const promotions: Promotion[] = [
  {
    title: "Weekday Reset",
    eyebrow: "Monday to Thursday",
    description:
      "Reserve any 90-minute treatment before 3 PM and receive a complimentary mineral soak.",
    value: "Includes 30 min soak",
  },
  {
    title: "Serenity for Two",
    eyebrow: "Couples suite",
    description:
      "A private garden suite ritual with massage, floral bath, and herbal sparkling tea.",
    value: "Save $80",
  },
  {
    title: "Glow Season",
    eyebrow: "Limited facial series",
    description:
      "Book three Mineral Glow Facials and receive a restorative LED session with each visit.",
    value: "3 visit package",
  },
];
