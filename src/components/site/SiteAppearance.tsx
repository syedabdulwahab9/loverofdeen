import { useEffect, useState } from "react";
import { useContent } from "@/lib/content";
import { appearanceCss, fontHref } from "@/lib/appearance";

/** Applies the colours, fonts and text size the owner chose in the admin panel. Renders nothing when untouched. */
export function SiteAppearance() {
  const { css, fonts } = appearanceCss(useContent("appearance"));
  // Only after the page has loaded: the saved choices are not part of the ready-made page, so adding them earlier would not match it.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;
  return (
    <>
      {fonts.map((f) => <link key={f} rel="stylesheet" href={fontHref(f)} />)}
      {css && <style data-site-appearance>{css}</style>}
    </>
  );
}
