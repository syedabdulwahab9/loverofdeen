<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Site-wide header/footer live in src/components/site and wrap <Outlet /> in __root.tsx; why: one shared layout.
- Programme/post/value content lives in src/components/site/data.ts; why: one place to edit copy.

- Admin editor is generic: src/components/admin/ContentEditor.tsx renders any section of `defaults` in data.ts; add a field to defaults and it appears in the admin automatically. Why: owner must edit everything without code changes.
- Admin uploads go to the private `media` bucket and are stored as 10-year signed URLs (public buckets are blocked in this workspace).
- Admin login maps username to synthetic email `<username>@admin.loverofdeen.app`; sign-ups are disabled in auth config. Why: owner wants username-only login, no public accounts.
- Site images are real files in public/images, referenced by absolute lowercase paths ("/images/name.png"); never use .asset.json CDN pointers. Why: the owner deploys from GitHub to their own hosting, where Lovable CDN URLs 404, and admin-saved content stores these paths, so they must stay stable.
- The slide-in menu is CSS-driven: a hidden `.site-menu-toggle` checkbox plus `.site-menu-*` rules in styles.css, with labels as the open/close controls; why: it must respond before hydration, so never move its open state into React state.
- Every route is listed in `pages` in vite.config.ts and prerendered to `dist/client/<route>/index.html`, and the router uses `trailingSlash: "preserve"`; add each new route to `pages`. Why: the owner's own hosting serves static files, where un-prerendered routes 404. No feature may depend on server functions or server routes for the same reason; data goes browser → Lovable Cloud.
- Sign-in gating for `_authenticated` happens in the layout component, not `beforeLoad`; why: a redirect thrown during hydration of this ssr:false route crashed the router.
- Every prefilled WhatsApp/email message and its link is built in src/lib/messages.ts (`messages`, `whatsappLink`, `emailLink`); why: one place for wording, and the no-emoji rule is tested in src/test/messages.test.ts.
- The site's public address, name and share image live in src/lib/site.ts (`SITE_URL`, `absoluteUrl`, `shareImageMeta`); every canonical, og:url and JSON-LD URL goes through `absoluteUrl`, and public/sitemap.xml and robots.txt repeat the same address. Why: one place to set the owner's domain.
- Icons are real files in public/ (favicon.ico 48px, favicon.png 192px, apple-touch-icon.png, icon-512.png) generated from the logo; keep these names. Why: Google reads the favicon from a stable URL and needs a square multiple of 48px.
- No visitor-facing wording is hard-coded in routes or site components: headings, eyebrows, labels and button text are fields in `defaults` (data.ts) read with `useContent`; menu names come from `settings.menu` via `useNavLinks()` in src/lib/content.ts. Why: the owner must be able to edit every text from the admin panel. Exceptions: head() titles/descriptions (prerendered) and the messages in src/lib/messages.ts.
- Any link the owner types in the admin panel is passed through `safeLink` in src/lib/links.ts before it reaches an href; why: it adds https:// to bare addresses and refuses script links.
- A list field inside a list item (e.g. `team.members[].socials`) needs one sample entry on the first default item; why: the admin editor copies that entry's shape for "Add".
- Owner-chosen colours, fonts and text size live in the `appearance` section; src/lib/appearance.ts maps each field to CSS variables and whitelists values (hex colours, listed fonts and sizes), and `SiteAppearance` applies them on public pages only, after mount. Why: nothing typed in the admin panel may inject CSS, the admin panel must stay usable whatever is chosen, and prerendered pages must hydrate cleanly. Fonts are `--site-font-*` variables for the same reason.
- Contact page rows come from the `contact.details` list; what each row's button opens is decided only by `contactHref` in src/lib/contact.ts (tested in src/test/contact.test.ts). Why: the owner adds and removes numbers, emails and links from the admin panel, and a typed value must never become a broken or unsafe link.
- A field shown as a drop-down in the admin panel is registered by name in `fieldChoices` (src/lib/admin-content.ts); `blankLike` starts a new list item on the first choice. Why: the generic editor decides the control from the field name alone.

- Founder, developer credit and related-site names live in src/lib/site.ts (`FOUNDER`, `DEVELOPER`, `RELATED_SITE`) and reach only head tags, JSON-LD and public/humans.txt, never visible page content; why: the owner wants search engines to know them without the site changing.
- Which About page profiles and extra links are shown is decided only by `shownProfiles` / `shownLinks` in src/lib/about.ts (tested in src/test/about.test.ts); why: blank or unsafe entries typed in the admin panel must never render.
