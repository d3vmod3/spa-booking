export type FAQ = {
  question: string;
  answer: string;
};

export const faqs: FAQ[] = [
  {
    question: "How early should I arrive?",
    answer:
      "Please arrive 20 minutes before your appointment so you can settle in, enjoy tea, and speak with your therapist.",
  },
  {
    question: "Can treatments be customized?",
    answer:
      "Yes. Every session begins with a short consultation so pressure, scent profile, temperature, and focus areas can be adjusted.",
  },
  {
    question: "What should I wear?",
    answer:
      "Wear whatever feels comfortable. Robes, slippers, private changing areas, and secure storage are provided.",
  },
  {
    question: "Do you accommodate couples bookings?",
    answer:
      "Yes. Couples rituals are hosted in a private suite and can be reserved through the booking page or by contacting the concierge.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "Appointments may be moved or cancelled up to 24 hours in advance. Late cancellations may be charged 50 percent of the service.",
  },
];
