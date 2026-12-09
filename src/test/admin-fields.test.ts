import { describe, expect, it } from "vitest";
import { defaults } from "@/components/site/data";
import { mergeWithDefaults } from "@/lib/admin-content";

describe("admin panel fields", () => {
  it("shows newly editable fields for a section that was saved before they existed", () => {
    const savedEarlier = { siteName: "My Institution", phone: "+91 00000 00000" };
    const merged = mergeWithDefaults(defaults.settings, savedEarlier) as typeof defaults.settings;
    expect(merged.siteName).toBe("My Institution");
    expect(merged.menu.contact).toBe("Contact Us");
    expect(merged.donateButton).toBe("Donate");
  });

  it("keeps a renamed menu entry and fills the others from the defaults", () => {
    const merged = mergeWithDefaults(defaults.settings, { menu: { about: "Who We Are" } }) as typeof defaults.settings;
    expect(merged.menu.about).toBe("Who We Are");
    expect(merged.menu.home).toBe("Home");
  });
});
