import { describe, expect, it } from "vitest";
import { defaults } from "@/components/site/data";
import { blankLike } from "@/lib/admin-content";
import { contactHref, contactKinds } from "@/lib/contact";

const row = (opens: string, value: string, link = "") => contactHref({ opens, value, link });

describe("contact page rows", () => {
  it("opens the right app for each kind of row", () => {
    expect(row("WhatsApp chat", "+91 85009 11812")).toMatch(/^https:\/\/wa\.me\/918500911812\?text=/);
    expect(row("Phone call", "+91 85009 11812")).toBe("tel:+918500911812");
    expect(row("SMS", "+91 85009 11812")).toBe("sms:+918500911812");
    expect(row("Email", "office@example.org")).toMatch(/^mailto:office@example\.org\?subject=/);
    expect(row("Web link", "Instagram", "instagram.com/loverofdeen")).toBe("https://instagram.com/loverofdeen");
    expect(row("Text only", "Instagram")).toBe("");
  });

  it("adds India's country code to a WhatsApp number typed without one", () => {
    expect(row("WhatsApp chat", "85009 11812")).toMatch(/^https:\/\/wa\.me\/918500911812\?/);
  });

  it("refuses unusable values instead of making a broken or unsafe link", () => {
    expect(row("Web link", "Site", "javascript:alert(1)")).toBe("");
    expect(row("Email", "not an email")).toBe("");
    expect(row("Phone call", "call us")).toBe("");
    expect(row("WhatsApp chat", "")).toBe("");
  });

  it("keeps the site's original contact rows as the starting list", () => {
    expect(defaults.contact.details.map((d) => d.label)).toEqual(["WhatsApp", "Telephone", "SMS", "Email", "Social media"]);
    for (const d of defaults.contact.details) expect(contactKinds).toContain(d.opens);
  });

  it("starts a newly added row on the first choice of its drop-down", () => {
    expect(blankLike(defaults.contact.details[0])).toEqual({ label: "", value: "", opens: "WhatsApp chat", button: "", link: "" });
  });
});
