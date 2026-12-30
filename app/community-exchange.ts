// Shared community exchange links. The interest form is the one encoded in the network flyer.
export const exchangeSignup = "https://www.surveymonkey.com/r/DNC3PSG";
export const exchangeFlyer = "/files/braid-community-exchange-network.pdf";
export const exchangeContact = "mailto:ocphdept@montefiore.org?subject=BRAID%20Community%20Exchange%20Network";

// Add confirmed public events here, keeping upcoming dates in chronological order.
export type ExchangeEvent = {
  name: string;
  date: string;
  location: string;
  description: string;
  registrationUrl?: string;
};
export const exchangeEvents: ExchangeEvent[] = [];
