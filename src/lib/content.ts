import { queryOptions, useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { defaults, navLinks, type Content, type ContentKey } from "@/components/site/data";

export const contentQuery = queryOptions({
  queryKey: ["site_content"],
  queryFn: async () => {
    const { data, error } = await supabase.from("site_content").select("key,data");
    if (error) throw error;
    const map: Partial<Record<string, unknown>> = {};
    for (const row of data) map[row.key] = row.data;
    return map;
  },
  // Kept short and re-checked every minute so a change saved in the admin panel reaches devices that already have the site open.
  staleTime: 10_000,
  refetchInterval: 60_000,
});

/** Returns saved content for a section, falling back to the defaults field by field. */
export function useContent<K extends ContentKey>(key: K): Content[K] {
  const { data } = useQuery(contentQuery);
  const saved = data?.[key];
  if (saved && typeof saved === "object") return { ...defaults[key], ...(saved as object) } as Content[K];
  return defaults[key];
}

/** The site's pages with their menu names, which the owner can rename in the admin panel. */
export function useNavLinks() {
  const menu = { ...defaults.settings.menu, ...useContent("settings").menu };
  return navLinks.map((l) => ({ to: l.to, label: menu[l.key] || defaults.settings.menu[l.key] }));
}
