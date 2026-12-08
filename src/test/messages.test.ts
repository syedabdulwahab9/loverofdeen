import { describe, expect, it } from "vitest";
import { emailLink, messages, whatsappLink } from "@/lib/messages";

const all = [
  messages.general(), messages.course("Tajweed & Nazirah Course"), messages.courseList(),
  messages.donated("1,000", true), messages.donated("", false), messages.monthlyDonation(),
  messages.emailSubject(), messages.emailBody(),
];

describe("ready-written contact messages", () => {
  it("contain no emojis or decorative symbols", () => {
    for (const m of all) expect(m).not.toMatch(/[\p{Extended_Pictographic}*_~]/u);
  });
  it("name the course being asked about", () => {
    expect(messages.course("Namaz Training Course")).toContain('"Namaz Training Course"');
  });
  it("opens WhatsApp with the message written", () => {
    const url = new URL(whatsappLink("+91 85009 11812", messages.general()));
    expect(url.pathname).toBe("/918500911812");
    expect(url.searchParams.get("text")).toBe(messages.general());
  });
  it("opens email with a subject and a message written", () => {
    const link = emailLink("info@example.org");
    expect(link.startsWith("mailto:info@example.org?subject=")).toBe(true);
    expect(decodeURIComponent(link.split("&body=")[1] ?? "")).toBe(messages.emailBody());
  });
});
