export type Therapist = {
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  image: string;
};

export const therapists: Therapist[] = [
  {
    name: "Amara Lorne",
    role: "Lead Holistic Therapist",
    bio: "Known for graceful, deeply intuitive bodywork that blends therapeutic precision with stillness.",
    specialties: ["Deep calm massage", "Aromatherapy", "Breath-led rituals"],
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Elian Park",
    role: "Facial Sculpting Specialist",
    bio: "A skin health expert focused on mineral repair, facial massage, and natural luminosity.",
    specialties: ["Facial massage", "Mineral treatments", "LED therapy"],
    image:
      "https://images.unsplash.com/photo-1611432579402-7037e3e2c1e4?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Noor Sayegh",
    role: "Body Ritual Curator",
    bio: "Creates sensorial body journeys using botanical blends, warm compresses, and restorative pacing.",
    specialties: ["Body polish", "Couples rituals", "Sleep therapy"],
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80",
  },
];
