import { describe, expect, it } from "vitest";
import { appearanceCss, appearanceDefaults } from "@/lib/appearance";

describe("appearance chosen in the admin panel", () => {
  it("changes nothing while every value is the original", () => {
    expect(appearanceCss(appearanceDefaults)).toEqual({ css: "", fonts: [] });
  });
  it("applies a changed colour, font and text size", () => {
    const { css, fonts } = appearanceCss({ ...appearanceDefaults, pageBackgroundColor: "#ffffff", headingFont: "Playfair Display", textSize: "Large" });
    expect(css).toContain("--background:#ffffff");
    expect(css).toContain('--site-font-display:"Playfair Display"');
    expect(css).toContain("html{font-size:106.25%}");
    expect(fonts).toEqual(["Playfair Display"]);
  });
  it("ignores anything that is not a plain colour code or a listed font", () => {
    const { css, fonts } = appearanceCss({ pageBackgroundColor: "red;}body{display:none", headingFont: "Comic Sans", textSize: "Huge" });
    expect(css).toBe("");
    expect(fonts).toEqual([]);
  });
});
