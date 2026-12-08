/**
 * The ready-written messages that open in WhatsApp or the visitor's mail app.
 * The owner wants these formal: plain text only, no emojis or decorative symbols.
 */
const ORG = "Lover of Deen Institution Online";
const GREETING = "Assalamu Alaikum wa Rahmatullahi wa Barakatuh,";
const CLOSING = "JazakAllahu Khairan.";

const letter = (...paragraphs: string[]) => [GREETING, ...paragraphs, CLOSING].join("\n\n");

export const messages = {
  general: () =>
    letter(`I am writing to enquire about ${ORG}. Kindly share further information about your programmes and the admission procedure.`),
  course: (title: string) =>
    letter(`I would like to enquire about the "${title}" offered by ${ORG}. Kindly share the course details, schedule, fees and the admission procedure.`),
  courseList: () =>
    letter(`I would like to enquire about the courses currently offered by ${ORG}. Kindly share the list of courses along with their schedules, fees and the admission procedure.`),
  donated: (amount: string, monthly: boolean) =>
    letter(`I wish to inform you that I have made a${monthly ? " monthly" : ""} donation${amount ? ` of ₹${amount}` : ""} to ${ORG}. Kindly confirm receipt at your convenience.`),
  monthlyDonation: () =>
    letter(`I would like to support ${ORG} with a regular monthly donation. Kindly guide me on how this may be arranged.`),
  emailSubject: () => `Enquiry - ${ORG}`,
  emailBody: () =>
    letter(`I am writing to enquire about ${ORG}. Kindly share further information about your programmes and the admission procedure.`, "Name:\nContact number:"),
};

const digits = (n: unknown) => String(n ?? "").replace(/\D/g, "");

/** A WhatsApp chat link that opens with the given message already written. */
export const whatsappLink = (number: unknown, text: string) => `https://wa.me/${digits(number)}?text=${encodeURIComponent(text)}`;

/** A mail link that opens with a subject and message already written. */
export const emailLink = (email: unknown) =>
  `mailto:${String(email ?? "").trim()}?subject=${encodeURIComponent(messages.emailSubject())}&body=${encodeURIComponent(messages.emailBody())}`;
