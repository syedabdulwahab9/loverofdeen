import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { defaults, type ContentKey } from "@/components/site/data";
import { mergeWithDefaults } from "@/lib/admin-content";

describe("admin panel editor", () => {
  it("shows every section without failing", () => {
    for (const key of Object.keys(defaults) as ContentKey[]) {
      const { unmount } = render(<ContentEditor value={defaults[key]} template={defaults[key]} onChange={() => {}} />);
      unmount();
    }
  });

  it("offers a colour picker, a font list and a text size list", () => {
    const onChange = vi.fn();
    render(<ContentEditor value={defaults.appearance} template={defaults.appearance} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("Page Background Color picker"), { target: { value: "#ffffff" } });
    expect(onChange).toHaveBeenLastCalledWith({ ...defaults.appearance, pageBackgroundColor: "#ffffff" });
    fireEvent.change(screen.getByLabelText("Heading Font"), { target: { value: "Playfair Display" } });
    expect(onChange).toHaveBeenLastCalledWith({ ...defaults.appearance, headingFont: "Playfair Display" });
    expect(within(screen.getByLabelText("Text Size")).getAllByRole("option").map((o) => o.textContent)).toEqual(["Small", "Normal", "Large", "Extra large"]);
  });

  it("adds a social account with a name and a link to a team member saved before socials existed", () => {
    const saved = { members: [{ name: "Ustadh Test", role: "Founder", bio: "", photo: "" }] };
    const value = mergeWithDefaults(defaults.team, saved) as typeof defaults.team;
    const onChange = vi.fn();
    render(<ContentEditor value={value} template={defaults.team} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Ustadh Test" }));
    const socials = screen.getByRole("heading", { name: /Socials/ }).closest("div")!.parentElement!;
    fireEvent.click(within(socials).getByRole("button", { name: /Add/ }));
    const next = onChange.mock.lastCall?.[0] as typeof defaults.team;
    expect(next.members[0]?.socials).toEqual([{ name: "", link: "" }]);
  });
});
