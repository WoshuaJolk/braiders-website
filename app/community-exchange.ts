// Shared community exchange links. The interest form is the one encoded in the network flyer.
export const exchangeSignup = "https://www.surveymonkey.com/r/DNC3PSG";
export const exchangeFlyer = "/files/braid-community-exchange-network.pdf";
export const exchangeContact = "mailto:ocphdept@montefiore.org?subject=BRAID%20Community%20Exchange%20Network";

// Add upcoming public events in chronological order; label tentative dates clearly.
export type ExchangeEvent = {
  name: string;
  date: string;
  location: string;
  description: string;
  registrationUrl?: string;
};
export const exchangeEvents: ExchangeEvent[] = [
  {
    name: "Let’s Talk About Alzheimer’s Disease",
    date: "Planned for February 2027 — date and time to be announced",
    location: "United Church of Jesus Christ, 3936 Bronxwood Avenue, Bronx, NY 10466",
    description: "Join us for short talks and small-group conversations about Alzheimer’s disease research and caregiver supports. Bring your questions, share your experiences, and learn together.",
  },
];
