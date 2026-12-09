import { describe, expect, it } from "vitest";
import { safeLink } from "@/lib/links";

describe("links typed in the admin panel", () => {
  it("keeps web addresses and site paths", () => {
    expect(safeLink("https://instagram.com/loverofdeen")).toBe("https://instagram.com/loverofdeen");
    expect(safeLink("/contact")).toBe("/contact");
  });
  it("adds https:// to an address typed without it", () => {
    expect(safeLink(" instagram.com/loverofdeen ")).toBe("https://instagram.com/loverofdeen");
  });
  it("refuses script links and empty or meaningless text", () => {
    expect(safeLink("javascript:alert(1)")).toBe("");
    expect(safeLink("")).toBe("");
    expect(safeLink("my page")).toBe("");
    expect(safeLink("//evil.example")).toBe("");
  });
});
