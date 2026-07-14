import { Droplets, Flower2, HandHeart, Leaf, Moon, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Service = {
  title: string;
  slug: string;
  duration: string;
  price: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Signature Serenity Ritual",
    slug: "signature-serenity-ritual",
    duration: "110 min",
    price: "$260",
    description:
      "A full-body reset with aromatic compresses, slow massage, scalp therapy, and warm botanical oils.",
    highlights: ["Aromatherapy", "Warm oil massage", "Scalp therapy"],
    icon: Sparkles,
  },
  {
    title: "Mineral Glow Facial",
    slug: "mineral-glow-facial",
    duration: "75 min",
    price: "$185",
    description:
      "A luminous facial using mineral-rich masks, lymphatic massage, and targeted hydration for a quiet glow.",
    highlights: ["Lymphatic lift", "Mineral mask", "LED finish"],
    icon: Droplets,
  },
  {
    title: "Deep Calm Massage",
    slug: "deep-calm-massage",
    duration: "90 min",
    price: "$210",
    description:
      "A therapeutic massage shaped around tension patterns, breath pacing, and restorative pressure.",
    highlights: ["Custom pressure", "Breathwork", "Heated stones"],
    icon: HandHeart,
  },
  {
    title: "Botanical Body Polish",
    slug: "botanical-body-polish",
    duration: "60 min",
    price: "$150",
    description:
      "A gentle exfoliation with rice bran, sea salt, and herb-infused oils followed by a silk body veil.",
    highlights: ["Rice bran polish", "Sea botanicals", "Silk veil"],
    icon: Leaf,
  },
  {
    title: "Moonlight Sleep Therapy",
    slug: "moonlight-sleep-therapy",
    duration: "80 min",
    price: "$195",
    description:
      "A sleep-focused treatment with magnesium, sound bowls, and slow touch to settle the nervous system.",
    highlights: ["Magnesium wrap", "Sound bowls", "Nervous system calm"],
    icon: Moon,
  },
  {
    title: "Couples Garden Escape",
    slug: "couples-garden-escape",
    duration: "120 min",
    price: "$480",
    description:
      "A private suite journey with side-by-side massage, floral bath soak, and sparkling herbal tea.",
    highlights: ["Private suite", "Floral soak", "Herbal toast"],
    icon: Flower2,
  },
];
