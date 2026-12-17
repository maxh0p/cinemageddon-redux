# Cinemageddon Redux

A modern, dark frontend for [cinemageddon.net](https://cinemageddon.net), delivered as a single
Tampermonkey userscript. It parses the legacy 2004-era server HTML on the fly and re-renders
each page client-side, with no server access, no API, nothing to install beyond the script.

![Browse page](screenshots/browse.jpg)

![Torrent details](screenshots/details.jpg)

![Homepage with news and poll](screenshots/home.jpg)

![Settings window](screenshots/settings.jpg)

## Features

- Two colour schemes, **Warm** (brown dark) and **Cold** (neutral graphite), switchable in the settings window
- Settings window, opened from the gear in the top bar or the Tampermonkey menu;
  anything marked ⚙ below can be turned on/off there
- Floating top bar (ratio, buffer, credits, PMs) that hides as you scroll down and returns as you scroll up
- Sidebar with sections that open and close, and stay how you left them
- Breadcrumbs on torrent pages that lead back to the search, filter or page you came from
- Browse as rich cards: covers, tags, seeder/leecher/snatch counts, featured shelf, sort chips,
  and optional IMDB titles under each card title ⚙
- Torrent details hero card with poster zoom, director/cast (fetched from IMDB), a one-click **IMDB** button plus **Letterboxd / YouTube / Stremio / DMM** buttons ⚙, and an inline comment box
- Forums, PMs, and comments restyled with proper post cards, quote/edit buttons, and BBCode rendering (including working `[hide]` spoilers)
- Every post box gets the same editor: BBCode toolbar, smilie picker, this site's own BBCodes (read live from `tags.php`), and an expandable live preview
- Collapsible panels remember whether you left them open
- Modernised forms: upload, profile edit, signup, PM compose, request pages
- User profiles as info-tile cards with country flag, action buttons, collapsible cigar shelves, and full-width BBCode Info section
- Friends/blocks as user cards, top-ten medals, site stats with clean bar charts, COCKS pages, helpdesk, site log, and ~45 routes in total
- imgur images un-blocked for UK ISPs via the [imgup.uk](https://imgup.uk) relay ⚙
- Pixhost images un-blocked in the UK via DuckDuckGo's image proxy ⚙
- External links open in new tabs; poster/screenshot images get a click-to-zoom modal
- Fails safe: if a page's markup can't be parsed (or isn't covered), the original legacy page is shown untouched

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) for your browser.
2. **Chrome / Edge only:** userscripts require the browser's developer mode.
   Go to `chrome://extensions`, and toggle **Developer mode** on (top right).
   Tampermonkey shows a banner walking you through this if it's off.
3. Click to install the script:

   **[Install Cinemageddon Redux](https://raw.githubusercontent.com/maxh0p/cinemageddon-redux/main/cg-redux.user.js)**

   Tampermonkey will open its install screen. Confirm, then reload cinemageddon.net.

Updates are picked up automatically through Tampermonkey's update checks
(`@updateURL` points at this repository). To update sooner, open the settings
window and press **Check for updates**. If a newer version is on GitHub you get
an **Install** button that opens Tampermonkey's update screen.

### Recommended Tampermonkey settings

- **Early injection**: modern (MV3) Tampermonkey injects scripts late by default,
  which can let the legacy UI flash before the script's dark cloak lands. Fix:
  Tampermonkey Dashboard → Settings → set *Config mode* to **Advanced** →
  section *Security* → set **Content Script API** to **UserScripts API Dynamic**.
  (This replaces the old MV2-era "Inject Mode: Instant" setting.)

No other settings are needed. The script's cross-origin requests (IMDB cast/crew,
Letterboxd links) are declared via `@connect` and work out of the box.

### Recommended Stylus addition

For a completely flash-free experience (covers the rare frame before Tampermonkey
injects, e.g. on cold browser starts), add the companion cloak style:

1. Install [Stylus](https://add0n.com/stylus.html).
2. Click to install the style:

   **[Install pre-render cloak](https://raw.githubusercontent.com/maxh0p/cinemageddon-redux/main/extras/cg-redux-cloak.user.css)**

   Stylus recognises the UserCSS format and opens its install screen.

3. In Stylus' own settings, enable the *Advanced* option
   **Instant injection via synchronous XHR** so the cloak applies before first paint.

The style hides the page until the userscript signals it has rendered
(a `data-cgx-ready` attribute on `<html>`), and **fails open**: if the userscript
never runs (Tampermonkey disabled, script updating, whatever), the page reveals
itself after 3 seconds. Safe to leave enabled permanently.

The cloak's canvas colour is fixed to the Warm scheme's background (a static
style can't read the userscript's stored choice), but both schemes are dark, so
the difference is imperceptible.

### Optional War Metal theme

A separate add-on script adds a **War Metal** colour scheme: blood red on black,
an inverted pentagram in place of the trefoil, photocopied category icons and
posters, a blackletter wordmark, stencil headings, typewriter metadata, rifle
round dividers, bullet holes, blood and barbed wire. The barbed wire is a public domain
trace from [Openclipart](https://openclipart.org/detail/1179/barbed-wire).

**[Install War Metal theme](https://raw.githubusercontent.com/maxh0p/cinemageddon-redux/main/extras/cg-redux-war-metal.user.js)**

Then pick it under Settings > Colour scheme. For a background picture, use
**War Metal: set background image** in the Tampermonkey menu and paste an
`https://` image URL; it shows black and white behind see-through panels and
stays in your browser. The add-on stores the theme in
`localStorage` (`cgx:theme-ext`) for the main script to read, so after installing
it, reload once before it appears. Put it above Cinemageddon Redux in
Tampermonkey's list so updates to the theme apply on the next load. The theme
loads its fonts (Pirata One, Stardos Stencil, Special Elite) from Google Fonts.

## Page coverage

Reworked: home/news, browse, torrent details, upload, requests, credits, featurama,
upload competitions, random trailer, top ten, site stats, ranks, invites, IRC/chat,
forums (boards, threads, search, compose/edit/quote), messages (inbox, sentbox, view, compose),
users, user details, friends & blocks, bookmarks, reseeds, snatches, cigars, tags, smilies, polls,
staff, site log, helpdesk, help articles, rules, donate, login, signup, profile edit,
and the COCKS pages (index, articles, listings, subscriptions, endoscope search).

Anything not covered renders as the untouched legacy site, and any parser failure on a
covered page falls back to the legacy page rather than a broken one.

## Privacy / external requests

- Cast, director, and rating info comes from IMDB's public suggestion API; Letterboxd
  links are resolved against letterboxd.com. Both are declared with `@connect`.
- `i.imgur.com` images are rewritten to the `imgup.uk` relay (imgur is blocked by
  several UK ISPs). The relay states a limit of ~30 requests/hour/IP.
  Can be turned off in the settings window if your ISP doesn't block imgur.
- Pixhost images load directly first. If Pixhost returns its "unavailable in the United
  Kingdom" image, that image's address is sent to DuckDuckGo's image proxy instead.
  Can be turned off in the settings window.
- The optional War Metal theme loads its fonts from Google Fonts.
- Nothing else leaves your browser; there is no analytics or telemetry of any kind.

## Development

Work against a local checkout with a dev-loader stub so edits apply on plain page reload:

```js
// ==UserScript==
// @name         Cinemageddon Redux (dev loader)
// @namespace    cg-redux
// @version      1.0
// @match        https://cinemageddon.net/*
// @match        http://cinemageddon.net/*
// @run-at       document-start
// @require      file:///path/to/your/checkout/cg-redux.user.js
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @connect      v3.sg.media-imdb.com
// @connect      letterboxd.com
// ==/UserScript==
```

One-time setup:

1. `chrome://extensions` → Tampermonkey → Details → **Allow access to file URLs** on.
2. Tampermonkey Dashboard → Settings → *Config mode*: **Advanced** →
   section *Externals* → **Update interval: Always**.

With that, Tampermonkey re-reads the `@require`'d file from disk on every page load.
Disable the real script while the dev loader is active, and keep the stub's
`@grant`/`@connect` lines a superset of the main script's, as its code runs under the
stub's grants.

Syntax check before reloading: `node --check cg-redux.user.js`.

## Changelog

### 1.1.1

- Pixhost unblocker also covers images on pixhost.cc

### 1.1.0

- New layout: floating top bar beside the sidebar, wider content, even gaps
- Top bar hides when you scroll down and comes back when you scroll up
- Sidebar sections and homepage news items open and close from their titles
- Breadcrumbs on torrent pages and filtered Browse pages
- Flatter styling across the site, with fewer boxes, pills and text sizes
- Torrent cards have the buttons in one row with the peer counts below
- Mediainfo uses the same rows as Torrent info, with the full report below
- YouTube button that searches for the film name and year
- Pixhost images load in the UK
- Colour scheme picker moved into the settings window
- Poll vote form restyled
- Upload page shows the announce URL with a copy button
- BBCode preview shows site codes such as `[torrent=]` and `[user=]`
- Short torrent descriptions are no longer squashed to the left

### 1.0.7

- Browse and My Uploads cards show format tags on long titles, which the
  site cuts short in the link text
- BBCode preview matches the posted result: `[hr]`, `[hide]`, `[pre]`, quote
  headers, spoilers, lists and text sizes render as the site renders them
- BB codes page test result keeps your own `[hr]` and no longer stops at the
  first list item

### 1.0.6

- BB codes page shows the test box and "Test this code!" button again, with the
  BBCode toolbar and live preview
- IMDB button on browse cards opens the first title on torrents with several IMDB IDs
- Posting a forum reply no longer lands on the old layout: `http://` pages are moved to `https://`
- Browse pager shows the current range as an active button

### 1.0.5

- Edit torrent page now uses the Redux layout, with the BBCode toolbar,
  live preview and a restyled delete panel
- My Uploads cards get an edit button, so there is no need to open the
  torrent page first

### 1.0.4

- Torrents with more than one IMDB ID get a collapsible film card per title, first one open,
  each with its own IMDB, Letterboxd, Stremio and DMM buttons
- Search by user ID: enter `user:12345` or paste a profile or `browse.php?owner=` link
- Helpdesk preview page now shows the Submit button, so tickets can be sent with the script on

### 1.0.3

- Paste a full IMDB URL into the browse or sidebar search and it searches for just the
  `tt` ID (works with www, mobile and language-prefixed links)

### 1.0.2

- Pumpkin badge on browse cards for Halloween freeleech torrents
- Seasonal Halloween theme in the picker, October only, with corner spider webs and bats
- New topic button restored on forum boards
- Bookmark star lights up for already bookmarked torrents on browse

### 1.0.1

- **Check for updates** in the settings window: compares your version with GitHub and
  offers an Install link
- Browse pager puts Prev/Next at either end and drops empty page chips
- Forum replies reload the thread in place, so the script stays active after posting
- Torrent details show the uploader and size under the filename
- Small text sizes bumped up a step for readability
- Cleaner featured cards and page titles (no accent borders or underlines)
- Sidebar toggle and settings gear are now properly centred SVG icons

## Support

If this script makes your CG browsing nicer and you fancy saying thanks,
you can [buy me a coffee on Ko-fi](https://ko-fi.com/maxh0p). ☕

## License

[MIT](LICENSE)
