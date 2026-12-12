import { describe, expect, it } from "vitest";
import { defaults } from "@/components/site/data";
import { shownLinks, shownProfiles } from "@/lib/about";
import { blankLike, mergeWithDefaults } from "@/lib/admin-content";

describe("About page profiles", () => {
  it("shows nothing until the owner fills a profile in", () => {
    expect(shownProfiles(defaults.about.profiles)).toEqual([]);
    expect(shownLinks(defaults.about.links)).toEqual([]);
  });

  it("shows a profile once it has a picture, a name or details", () => {
    const blank = { image: "", title: "", subtitle: "Teacher", description: "", links: [] };
    const shown = shownProfiles([blank, { ...blank, title: "Ustadh Ahmed" }, { ...blank, image: "/images/a.png" }, { ...blank, description: "Details" }]);
    expect(shown.map((p) => p.title || p.image || p.description)).toEqual(["Ustadh Ahmed", "/images/a.png", "Details"]);
  });

  it("shows an extra link only with a name and a safe address", () => {
    expect(shownLinks([{ label: "Our channel", link: "youtube.com/@lod" }, { label: "", link: "https://a.org" }, { label: "Bad", link: "javascript:alert(1)" }]))
      .toEqual([{ label: "Our channel", href: "https://youtube.com/@lod" }]);
  });

  it("gives an About section saved earlier the new fields, and a new profile its links list", () => {
    const merged = mergeWithDefaults(defaults.about, { title: "Our Story" }) as typeof defaults.about;
    expect(merged.title).toBe("Our Story");
    expect(merged.profiles).toHaveLength(1);
    expect(blankLike(defaults.about.profiles[0])).toEqual({ image: "", title: "", subtitle: "", description: "", links: [] });
  });
});
