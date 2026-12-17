# HANDOFF.md

## 2026-12-17 (night): main merged into landing-live, stray files untracked

### Asked

Merge `main` into `landing-live`, then take the test video and `.DS_Store` out of the branch.

### Changed

- `main` is merged in (8c88d2e). HANDOFF.md was the only conflict, and every entry from both sides is kept.
- `testfootage-squished.mp4` (8.4 MB, a test export at the repo root) and `.DS_Store` are no longer tracked, so they will not be served once this branch reaches `main`. Both are still on Paul's Mac. `.DS_Store` was already in `.gitignore` but had been committed before; `testfootage-*.mp4` is now ignored too.

### Open

The test video is still in git history, though no longer served. `landing-live` is not on `main` yet, so contrapaul.com still plays the old reel.

## 2026-12-17 (evening): last galaxy descriptions from Paul

### Asked

Paul sent the wording for the 12 descriptions that were left, and asked for Recess Dodgeball to go (DuoShan replaced it).

### Changed

- `galaxy/js/network.js` has Paul's text for AI, Task Analysis, make's Tools, Languages, Fun and Students, and five games. No `[Paul]` placeholders are left. `panel.js` still hides any new one.
- Recess Dodgeball is off the map, and a test keeps it off. Only the galaxy changed: the page on games.contrapaul.com was not touched.

## 2026-12-17 (later still): six galaxy descriptions from the homepage

### Asked

Copy the homepage's descriptions into the six galaxy panels that were blank.

### Changed

- Curriculum, MYP Design, Breadboard, MakerWorld, Instagram and YouTube in `galaxy/js/network.js` now use the homepage site map wording.

### Open

12 `[Paul]` descriptions are left to write in `network.js`. They stay hidden from visitors.

## 2026-12-17 (later): galaxy has every homepage site map link

### Asked

Add the links from the homepage site map to the galaxy, and keep the extra links the galaxy already has.

### Changed

- Two of the 26 homepage links were missing. Added Starfighters as a star (`sites.js`, and the plain list in `galaxy/index.html`) and My projects as a planet around make (`network.js`), with the homepage's descriptions. Nothing was removed.
- The stars are spaced by how many there are, so the others moved a little.
- A new test fails if the homepage site map gets a link that the galaxy lacks.

## 2026-12-17: Galaxy link on the landing page

### Asked

A small Galaxy link beside Site map.

### Changed

- `index.html` has a "Galaxy" link to `/galaxy/` beside "Site map" at the bottom of the video, in the same style. One rule in `video/landing.css` keeps the two together on the left.

### Open

`/galaxy/` still has `noindex`, so search engines skip it.

## 2026-12-16 (later): galaxy placeholders hidden

### Asked

Hide the `[Paul]` placeholders on /galaxy/ from visitors until Paul writes them.

### Changed

- `panel.js` skips any description that starts with `[Paul]`, and shows a media box only when a node has `media`. The placeholders stay in `network.js` as the to-do list: replace one with real text and it appears.
- The styles for the empty media box are gone. Cache keys are `?v=5`. A new test checks that no panel or site map shows `[Paul]`.

### Open

18 descriptions to write, and the other open points from the entry below.

## 2026-12-16: galaxy updated live at /galaxy/

### Asked

Put the galaxy live at contrapaul.com/galaxy as a fun feature, not as the landing page.

### Changed

- The galaxy was already on `main` (PR 5) in an older version. This release adds commit 9b991d3, left out on 2026-12-10: no intro overlay, and MakerWorld, Instagram and YouTube as planets around About.
- The landing page is untouched, and nothing on it links to the galaxy.
- **Left out:** commit 472ce4d on `landing-live` (the smaller video reel), which is still unreleased.

### Open

- 18 of 44 descriptions are `[Paul]` placeholders (hidden from visitors since the entry above).
- `/galaxy/` still has `noindex`.
- trivia.contrapaul.com answers 401 (login), so its star leads to a login prompt.
- Starfighters and My projects are on the landing page but not in the galaxy.
- Real phone check.
## 2026-12-10 (tenth pass): smaller reel, so it stops freezing

### Asked

Paul loaded the live site twice and the video stopped about 15 seconds in each time.

### Cause

The likely cause is download speed. The whole file came down from contrapaul.com at 1.2 and 2.1 Mbps on two tries from Paul's Mac, and the reel needed 1.32 Mbps. The stop was not reproduced on the live site itself, but a local server limited to the slower speed made the old file stop again and again.

### Changed

`video/media/wide.mp4` is replaced by two files, both made from it. `landing.js` picks AV1 when the browser says it can play it.

- `reel-av1.mp4`: full size, 0.52 Mbps, 3.4 MB, VMAF 94 against the old file.
- `reel-h264.mp4`: 1366x720, 0.77 Mbps, 4.9 MB, VMAF 89. For browsers without AV1.

To make them from a new edit (best from a high quality export, not a squeezed one):

    ffmpeg -i edit.mp4 -an -pix_fmt yuv420p -c:v libsvtav1 -preset 5 -crf 38 -g 120 -movflags +faststart reel-av1.mp4
    ffmpeg -i edit.mp4 -an -pix_fmt yuv420p -vf scale=-2:720 -c:v libx264 -preset slower -crf 25 -g 120 -movflags +faststart reel-h264.mp4

### Verified

App browser, local server limited to 154 KB/s: both new files play past the first loop. AV1 paused once, for under 0.1 s, at the start. H.264 had a few pauses of up to 0.3 s in its first 4 seconds, then none.

### Open

Safari and a real phone are still unchecked. `www.contrapaul.com` has no DNS record.

## 2026-12-10 (ninth pass): the video landing page goes live

### Asked

Replace the live contrapaul.com with this work. Paul will shoot more video and edit the reel differently on 2026-12-11.

### Changed

- **Root:** `index.html` is now the video landing page, without `noindex`. Its styles, script and footage stay in `video/`, and `/video/` redirects to `/`.
- **Old page:** still in git as `index.html` at commit e7d4b02. `style.css` stays, because `about.html` uses it.
- **Left out:** commit 9b991d3 (galaxy intro overlay and About planets), which is on `galaxy-demo` and `video-landing` but was never merged. The release was built from `main` on `landing-live`.

### To swap the reel

See the tenth pass: the reel is now two files, plus `video/media/poster.jpg` (its first frame).

### Open

The DESIGN sign shot makes the text hard to read. Safari and a real phone are still unchecked.

## 2026-12-10 (eighth pass): Breadboard, smaller text, lower-case

### Asked

Replace Macropad with Breadboard, make the byline and menu slightly smaller, and use all lower-case.

### Changed

- **Edu, Tools:** Breadboard (`edu.contrapaul.com/tools/breadboard/`) replaces Macropad in the drop down and the site map.
- **Size:** byline, menu and drop down links are about 10% smaller on desktop and 6% smaller for the byline and menu on phones. Row height is unchanged.
- **Case:** the whole page, site map included, is lower-case through one `text-transform` rule on `body`. The HTML keeps its capitals.

### Verified

App browser at 320x568, 375x812, 812x375 and 1440x810: no capitals left, everything fits. The Breadboard link answers 200.

### Open

The DESIGN sign shot. Whether the worksheet in the second shot is a student's work. Safari and a real phone are still unchecked.

## 2026-12-10 (seventh pass): vertical drop downs, shorter byline, Instrument Sans

### Asked

Drop down links vertical and tighter. Remove "based in Shenzhen, China." from the byline. More font ideas, as Paul is not sold on Lexend.

### Changed

- **Drop downs:** each list hangs under its own word, one link per line, 30px rows (was 44px). On rotated phones the long lists take two columns, because seven rows do not fit.
- **Byline:** "Paul Kwiatkowski, Design Technology educator, maker, and creator". Upright phones keep the short version.
- **Font:** Paul chose Instrument Sans from a second gallery of nine (gallery now removed). One variable file in `WEB/InstrumentSans/` with its OFL licence, cut down to Latin letters from the source font in the make repo. The text over the video is a step bolder than in the gallery, because it looked thin on the pale shots. `WEB/Lexend/` is deleted, as nothing else used it.

### Decided

Paul says the "Student2.4G" name in the last shot is fine.

### Verified

App browser at 320x568, 375x812, 812x375 and 1440x810: every list fits and no site map labels overlap. Escape closes a list.

### Open

The DESIGN sign shot. Whether the worksheet in the second shot is a student's work. Safari and a real phone are still unchecked.

## 2026-12-10 (sixth pass): plain crop, much lighter filter

### Asked

Use the plain centre crop: the framed one jerks at each new shot. Less of the dark filter, with less opacity and less spread, because it hides the grade and leaves bands of light at the top and above the footer.

### Changed

- **Crop:** plain centre crop only. `?framed` and its `SHOTS` table are gone from `landing.js`.
- **Filter:** flat dimming 12% (was 26%). The patch behind the text is 28% at its middle (was 55%), and fades out just past the text instead of filling the screen. The fade up from the bottom is gone.
- **Letters:** a soft dark shadow on the text makes up for some of the lost dimming. The values are `--dim`, `--dim-centre` and `--shadow` in `landing.css`.

### Verified

App browser, paused on several shots at 375x812, 812x375 and 1440x810: no bands, no sideways scroll.

### Open

White text is hard to read over the lit DESIGN sign (about 17 to 20 seconds in), worst for the byline. Contrast there is lower than before and was not measured. Safari and a real phone are still unchecked.

## 2026-12-10 (fifth pass): byline above the links

### Asked

First: title "contrapaul | paul kwiatkowski", no name in the byline, byline above the links. Paul did not like the result, so: back to "contrapaul" and two lines, but above the links.

### Changed

- **Title and byline:** same wording and sizes as the fourth pass. "Two lines" was read as the title on one line and the byline, with the name, on the next.
- **Position:** the byline is now between the title and the links, and stays visible when a group is open.

### Verified

App browser at 320x568, 375x812, 780x1024, 812x375 and 1440x810: the byline stays on one line and every group fits. Contrast was measured on the rejected version only (byline about 6:1 at its lowest); the byline is now wider and has not been measured again.

### Open

Safari and a real phone are still unchecked. Paul to choose the crop.

## 2026-12-10 (fourth pass): smaller title, one-line byline, Lexend

### Asked

The title is too large, the byline should be on one line, and the font is not right: make a quick gallery of suggestions.

### Changed

- **Title:** about half its old size on desktop (64px, was 120px) and a third smaller on an upright phone.
- **Byline:** always one line. Below 48rem wide it switches to "Paul Kwiatkowski // designer / educator / maker" (from the site's meta description), because the full sentence cannot fit at a readable size.
- **Font:** Paul chose Lexend from a gallery of nine (gallery now removed). It is in `WEB/Lexend/` with its OFL licence, copied from the edu repo. The page no longer uses Bespoke Slab.

### Verified

App browser at 320x568, 375x812, 780x1024 and 812x375: the byline stays on one line with nothing off screen.

### Open

Safari and a real phone are still unchecked. Paul to choose the crop.

## 2026-12-10 (third pass): Edu menu and new link lists on /video/

### Asked

Edu still opens the site, but also has drop downs for Curriculum and Tools. Games: add Flashstone and Starfighters, remove Arcade for now, mark Output "In progress". Projects: remove Flashstone, add a direct link to Paul's own projects on Make as well as the whole site.

### Changed

- **Edu:** the word is a link, the arrow beside it opens two rows: Curriculum (DP, MYP) and Tools (Macropad, IA guide, Auditorium). The bold row names link to the full pages.
- **Games and Projects** as asked. "My projects" goes to `make.contrapaul.com/projects/`, Starfighters to `starfighters.contrapaul.com`.
- **Footer** matches, so the arcade is not linked from this page at the moment.

### Verified

App browser at 320x568, 375x812, 812x375 and 1440x810: every group fits and opens. The new link targets answer 200.

### Open

Paul to pick which tools to feature. Safari and a real phone are still unchecked.

## 2026-12-10 (later): link groups on /video/, pushed to `video-landing`

### Asked

Push the prototype for a phone preview. Group the links: Edu, Games, Projects and About (which also leads to the blog). Games and Projects expand.

### Changed

- **Centre menu:** Edu is a plain link. Games, Projects and About open one at a time in the space the description fills, so nothing moves. Escape closes. About holds the About page and the blog.
- **Footer:** the same four groups. Edu gained four pages linked from the current landing page. The social links are under About.
- **Safari fallback:** `pages.dev` previews ignore range requests (200, not 206), which Safari needs for video. If playback fails, `landing.js` fetches the whole file and plays that. contrapaul.com did answer 206 for a font file; not checked there for an mp4.

### Verified

App browser at 320x568, 375x812, 812x375 and 1440x810: groups open, switch and close, nothing overflows, and the fallback plays after a forced load error. Lowest sampled contrast for the new menu: 5.6 to 1 (phone sizes).

### Not verified

Safari or a real phone, including whether the fallback triggers there.

## 2026-12-10: video landing page prototype at /video/

### Asked

Paul: a new landing page with a looping background video, a minimal overlay in the centre and a site map in the footer. See how the current wide footage looks filling a tall phone, and rotated, before making a tall video. Paul has UI ideas but wants to see a first version.

### Built

- `video/` (own folder, `noindex`, same approach as the galaxy demo). `index.html` at the root is untouched.
- `video/media/wide.mp4` is `testfootage-squished.mp4` with the sound removed and not re-encoded (8.4 MB). The file was asked for as `test footage.mp4`; this was the only video in the repo.
- `/video/` scales the footage to fill, cropped at the centre. `/video/?framed` moves the crop for each shot (the `SHOTS` table in `landing.js`). The two differ only on tall screens.
- The video does not start for visitors who ask for reduced motion or data saving. There is a pause button.
- Wording and links come from the current page and `galaxy/js/sites.js`, some shortened. trivia is left out because the live site answers 401.

### Verified

In the app's browser at 1440x810, 375x812 and 812x375: plays, loops, pause and play work, no sideways scroll, no requests to other hosts. Text contrast sampled once a second through the video: lowest 5.4 to 1. `npm test` 32 pass (galaxy only, nothing there covers this page).

### Not verified

A real phone or any Safari. The local Python server does not answer range requests, which Safari needs for video, so use a Cloudflare preview for that.

### Open

Paul to choose the crop, and whether to make a tall video. Check that the worksheet in shot 2 is not student work. The breadboard screen in the last shot shows a wifi name.

## 2026-11-26: intro overlay off, About gets planets

### Asked

Remove the "Paul Kwiatkowski" title and description in the bottom left of the zoomed-out view. Add planets to the centre (About) star that link to Instagram, MakerWorld and so on.

### Changed

- **Intro overlay:** hidden on the map (visually hidden, so screen readers and the no-WebGL page still get the name, description and hint). The "Pick a star..." hint goes with it.
- **About planets:** MakerWorld, Instagram and YouTube are now planets orbiting the About star (`about/makerworld`, `about/instagram`, `about/youtube`), using the three links About already had. Descriptions are `[Paul]` placeholders. The old link chips in the About panel are gone; the panel now lists the planets and a "Visit the About page" button.
- Cache keys bumped to `?v=4`.

### Verified

`npm test` 32 pass (the About test now checks the three planets). Headless Chromium at 1280x800 and 375x812: no overlay at the root, About shows three orbiting planets, the Instagram planet opens its panel with "Open page". 60 fps, only localhost requested, no console errors.

### Open

Any other social links Paul wants (only these three were in the data). Real phone check.

## 2026-11-23 (evening): Paul's second review

### Asked

Three spiral arms; planet and star names only while hovering; no constant "contrapaul" at the centre; a click without dragging should zoom out again; the centre star is the About tab; softer arm edges at full zoom-out; a much denser, more colourful starfield with faint nebulae. Paul is still deciding whether the page should start on About.

### Changed (lead, directly)

- **Three arms:** `GALAXY.arms = 3`; sites alternate over the three arms.
- **About at the centre:** the `about` node is a star at r 0 (radius 1.6, warm white). The core glow fades as the camera nears the centre, so flying in does not white out. The core itself no longer has a label (`showsLabel` returns false for root).
- **Names on hover only:** every label's text is hidden unless hovered, keyboard focused or (on touch) tapped once; the second tap flies.
- **Click the sky to zoom out:** a click or tap on the canvas with under 4 px of movement zooms out one level; a drag still only turns the view. Escape and the panel link still zoom out and focus the body you came from; a sky click does not, so no name pops up.
- **Soft edges:** arm points jitter in radius, half of them form a wide dim halo around each arm, and brightness fades from r 800 to 1400 instead of stopping at the rim. Glow clouds follow the same rule.
- **Sky:** 30000 stars (14000 on phones) in nine colours from blue to red, plus a nebula shell: patchy fbm noise in blue, magenta and orange at low brightness, one draw call.
- **Favicon 404:** the demo asked for a missing `/favicon.ico`; an empty inline icon stops the request.
- Hint text now says "Click the sky to zoom out." Cache keys bumped to `?v=3`.

### Starting on About

Not made the default. `/galaxy/#about` already opens there; a click on the sky then zooms out to the whole galaxy. Making it the default is a one-line change in `main.js` (the boot route).

### Verified

`npm test` 32 pass. Headless Chromium at 1280x800 and 375x812: 60 fps, 48 draw calls, only localhost requested, no console errors. Click on sky at #edu goes to root; a drag at #edu stays at #edu; #about shows the central star inside the bulge with no white-out.

### Not verified

Real phone. The phone hint says "Click" where "Tap" would read better.

## 2026-11-23 (later): Paul's first review of the demo

### Asked

Panel only after the flight lands; spiral should turn counter-clockwise; much more glow; a starfield; star system names on hover only; multi-column site map; a classy serif instead of JetBrains Mono; remove the bottom "Site map as a list" tab and rename the header "List" to "Site map"; an x to hide each panel; drag to look around without zooming out; fly between solar systems.

### Changed (lead, directly)

- **Panel timing:** content is set on navigation, but the panel slides out only when the flight lands, then takes focus. The view offset follows the panel.
- **Close:** an x hides the panel (`data-close-panel`); the view recentres. Clicking the active star or planet brings it back.
- **Rotation:** disk, stars and orbits now turn counter-clockwise seen from above, so the arms trail as in a real spiral (`cosmos.js`, `galaxy.js`).
- **Glow:** 1400 soft glow clouds along the arms and bulge (700 on phones; they fade when the camera is inside them), a brighter, wider core, stronger star halos, glow points visible from farther away.
- **Starfield:** 7000 sky stars (3500 on phones) with power-law brightness, white, blue and warm.
- **Names on hover:** star system names show on hover or keyboard focus. On touch, the first tap shows the name and the second flies. Planet and moon names still show inside a system.
- **Between systems:** every star stays a link from any view, so you can fly straight from one system to another. System views now sit lower (elevation 0.24), so the galactic band with other systems is on screen. Dragging up or down shows more.
- **Drag to look:** dragging the sky turns and tilts the camera; it no longer zooms out (a background click used to). The auto turn to a planet's lit side stops once you drag, until the next flight.
- **Site map:** header button "Site map"; the bottom tab is gone; the sheet is up to 74rem wide with up to 4 columns.
- **Font:** EB Garamond (OFL, copied from the flashstone repo into `galaxy/fonts/`, with its licence). JetBrains Mono is no longer loaded by the demo.
- **Bug fixed:** on every route change the label class reset dropped `is-shown`, so labels that stayed visible (the active star's own name) became invisible and unclickable.

### Verified

- `npm test`: 32 pass.
- Headless Chromium, 1280x800: the name is hidden, then shown on hover; the panel is closed mid-flight and open after landing, with focus on its title; the x hides it; dragging leaves the hash unchanged; clicking the active star reopens the panel; a flight from `edu` straight to `trivia`; the site map in 4 columns in EB Garamond; no page errors.
- 375x812 with touch: the first tap shows "time" and stays at the root; the second tap flies. 60 fps, 47 draw calls.

### Still open

- Not yet on the preview URL (needs a push), not on a real phone.
- From a system's default view only a few other systems are on screen; the rest need a drag. Paul to judge.
- Leaf stars seen up close (e.g. trivia) look blotchy, with long spikes. Tune by eye.
- No wheel or pinch zoom (not asked for).

## 2026-11-23: 3D galaxy demo at /galaxy/ (branch `galaxy-demo`, local, not pushed)

### Asked

Paul: demo first in its own folder, real 3D with three.js, try an Inkling swarm first, add smooth navigation and a pull-up conventional map, placeholders for media. Paul decides whether it replaces the landing page.

### Built

- `galaxy/`: `index.html` (canvas, label layer, panel, site map `<dialog>`, no-JS list), `galaxy.css`, `vendor/three-0.186.1/` (minified from the npm package, with its licence, loaded through an import map).
- Lead (Claude): `js/cosmos.js` (stars on log-spiral arms, planets and moons on inclined Kepler orbits, `positionsAt(t)`), `js/view.js` (camera fit, flights, lit-side azimuth), `js/atlas.js` (site map tree, label relations), `js/main.js` (renderer, flights, labels, routing, panel, site map). Kept from draft 1: `sites.js`, `network.js`, `route.js`, `panel.js`, `random.js`.
- Swarm (Inkling 2 Mini on the Spark, `low` thinking, own worktrees): `js/three/galaxy.js` (50k disk points, core glow, sky), `js/three/star.js` (granulated, limb-darkened body and halo), `js/three/planet.js` (six surface types, lit from the star, atmosphere rim, ringed gas giants). Each finished its card in 2 to 5 minutes with one commit and tests; the briefs gave exact formulas. Runner and briefs: `tools/swarm/`; rules: `AGENTS.md`.
- 32 Node tests (`npm test`; `three` is a dev dependency so Node can import it).

### Decided (lead)

- Smooth navigation: a flight eases distance in log space, keeps the target's angle from the screen centre shrinking when zooming in, and rises between far systems. After landing, the camera follows the live, orbiting target. At a planet or moon the camera swings to the lit side. Hovering or focusing a label slows time.
- No bloom pass and no log depth buffer: glow quads instead, and `near`/`far` follow the camera distance.
- Additive glow shaders skip the sRGB conversion. With it, faint tails were lifted into a flat grey halo and a washed-out disk (my error in the first spec; fixed by the lead after merging).
- Galaxy arms thinned (`0.12 + 0.12 r / 1000`) so they read at the galaxy view.

### Verified

- `npm test`: 32 pass.
- Headless Chromium (playwright, GPU) at 1280x800 and 375x812: galaxy, system, hub, moon views; Escape, Back, a far jump through the site map; the site map sheet. 60 fps at the cap, at most 46 draw calls, 50k points desktop and 20k phone. Only `localhost` requested; the only console error is a missing favicon (404).

### Still open

- Not seen on a real phone, in Safari or Firefox, or by Paul.
- Labels overlap on the phone galaxy view and in busy systems (edu/tools). Playwright reports labels as never "stable" because they orbit; real clicks work, but moving targets may be hard to tap on a phone.
- The galaxy is small on a portrait phone (it fits the width).
- Pink star-forming knots look saturated up close. Tune by eye.
- Node list, descriptions and media are still the draft-1 placeholders.
- Rolling into the main page: move `galaxy/` contents to the root, drop `noindex`, and switch `style.css` users as PLAN.md describes.

## 2026-11-23: next step, a real 3D galaxy (for a local session)

### What Paul asked for

- A much more realistic, **real 3D** galaxy built with **three.js**. "Nothing fake": no 2D projection tricks.
- Star systems with orbiting planets, some with moons.
- Use the Inkling swarm on the Spark, per `INKLING.md` (Paul's `~/Documents/INKLING.md`).

### Why this is a handoff

The cloud session that built draft 1 could not reach the Spark: `spark-053e.taila01541.ts.net` does not resolve there, and `ssh` and `pi` are not installed. Paul will run the next step as a local session. Nothing for the 3D version has been written yet.

### Where things stand

- Branch `claude/eager-sagan-7c5vz1` holds draft 1, a 2D SVG orbit map (entry below). `npm test` passes 20 tests.
- **Keep:** `js/sites.js`, `js/network.js` (node tree and id rule), `js/route.js`, `js/panel.js`, `js/random.js`, `sites.html`, the no-JS list in `index.html`, the panel and header styles in `map.css`, the history rule and keyboard and focus behaviour in `main.js`, and the tests for all of these.
- **Replace:** `js/layout.js`, `js/scene.js`, `js/camera.js`, `js/stars.js`, the SVG stage in `index.html` and the animation loop in `main.js`, together with their tests (`layout.test.mjs`, the camera half of `route-camera.test.mjs`, the scene and stars half of `scene-panel.test.mjs`).
- PLAN.md's "Direction change 2026-11-23" section describes the 2D draft. Update it once the 3D decisions below are confirmed.
- With `plan.json` reachable locally, fill in the full node list and replace the `[Paul]` placeholders and guessed URLs in `js/network.js`. This needs no 3D work and can happen first.

### Suggested design (for the lead to confirm or change)

Mapping from the site tree to astronomy:

| Tree | Galaxy |
|---|---|
| root `contrapaul` | galactic core (bright bulge, no sphere) |
| site, and special (`about`, `dei`) | star system: a star, placed along a spiral arm; specials sit close to the core |
| page directly under a site (`edu/ai`, `games/*`, blog posts) | planet orbiting the star |
| hub (`edu/tools`, `edu/curriculum`, `make/tools`, `make/fun`) | planet with moons |
| page under a hub | moon |
| leaf site (`blurt`, `trivia`, ...) | a lone star |

Technical choices:

- **three.js, vendored and pinned.** Copy `three.module.min.js` and the bloom addons (`EffectComposer`, `RenderPass`, `UnrealBloomPass`, `OutputPass` and their dependencies) into `vendor/three-<version>/`, loaded through an import map. There is no CDN (the plan's no-external-hosts rule), and the versioned folder can be cached as `immutable` in `_headers`.
- **Scale.** Galaxy radius about 1000 units, systems about 10 to 30 units across, a logarithmic depth buffer. At the galaxy view a system is just its star; zooming in reveals planets.
- **Motion.** The galaxy disk turns slowly. Planets follow Kepler's law (period proportional to r^1.5) on slightly inclined orbits; moons orbit their planets. Faint orbit lines are shown only for the active system.
- **Rendering.** Galaxy: about 30k to 60k additive points (log-spiral arms, warm bulge, blue-white arms, sparse pink star-forming regions) plus a distant star sphere. Stars: an emissive shader with a few spectral colours, granulation, limb darkening and a glow sprite, plus bloom. Planets: one shader for rocky, gas and ice types, with day and night set by a uniform holding that planet's star position (no point lights) and an atmosphere rim. Moons: the rocky type, grey.
- **Labels and clicks.** HTML `<a href="#id">` labels projected over the canvas each frame. This keeps the current accessibility, focus and history behaviour, and gives large click targets. The canvas is `aria-hidden`. Show labels using the same relation rules as draft 1 (active, path, children, siblings).
- **Camera.** A perspective camera following the active node's live position, in spherical coordinates (distance, azimuth, elevation). Distance eases in log space and the camera drifts slowly around the target. Mouse movement nudges azimuth and elevation, which gives true 3D parallax. Use `camera.setViewOffset` to keep the target clear of the panel (right side on desktop, bottom sheet on phones). Hovering a label slows time, as in draft 1.
- **Fallbacks.** No WebGL: keep the static list (do not add `map-ready`). Reduced motion: no orbit or drift, camera snaps. Cap pixel ratio at 2 (1.5 on phones), and pause when the tab is hidden.

### Suggested swarm split (per INKLING.md sections 4 to 6)

The project is small, so planners are optional; at most one art-direction planner (`high`).

**Lead (Claude, local) does first.** INKLING.md notes that 3D maths stalls Inkling, so all orientation and vector maths stays with the lead:

1. Vendor three.js and add the import map.
2. Write the contract: a pure, Node-tested `js/cosmos.js` (system placement on arms, orbit radii, inclinations, periods, phases, `positionsAt(t)`) and a pure `js/view.js` (camera spherical maths, easing, view per node kind).
3. Build a runnable skeleton: renderer, bloom, plain spheres for star, planet and moon, labels, camera, routing, panel. It must already work end to end.
4. Write `AGENTS.md` (ownership, no remote assets, `npm test`, "you cannot open a browser") and copy `tools/swarm/` from the starfighters repo.

**Builders (Inkling, `low` thinking, own worktrees, disjoint files).** Each brief gives exact formulas, the uniforms it receives and target values such as "core glow at most X". Open-ended visual briefs did badly in the starfighters run.

| Role | Owns | Brief essentials |
|---|---|---|
| `galaxy` | `js/three/galaxy.js` | Arm formula, counts, colour ramp, point size attenuation, seeded via `js/random.js` |
| `star` | `js/three/star.js` | Shader uniforms (colour, time), limb darkening, granulation, glow sprite size relative to radius |
| `planet` | `js/three/planet.js` | Planet types, `uStarPos` lighting, atmosphere rim, band and noise parameters; moons reuse the rocky type |
| `data` | `js/network.js`, `js/sites.js` (descriptions only) | Full node list from `plan.json`; id rule; tests stay green |

**Lead after merging:** a headless and a visible browser pass at 1280x800 and 375x812. Check for whiteout from stacked additive effects and bloom (a starfighters bug), labels at every zoom level, fps and draw calls, and focus and Escape and Back. Then send short, specific bug lists to fixers.

### Acceptance additions for the 3D version

- Real 3D scene in three.js; all assets local; `npm test` green.
- Every site is a star system; hubs are planets with moons; pages are planets or moons.
- Zooming in flies the camera; Escape, Back and "Zoom out" fly back out one level.
- Labels are keyboard-focusable links; the no-WebGL and no-JS fallback is the site list.
- Smooth on a mid-range phone at 375x812 (a frame-time budget to be set by the lead).

## 2026-11-23: landing page draft 1 (dynamic galaxy)

### Built

- `index.html`: the star map, an intro shown at the root view, the side panel (bottom sheet on phones) and a static no-JS list of sites.
- `sites.html`: static list of every subdomain, one line each.
- `map.css`: map, panel and sites page styles. The map is always dark; the panel and sites page follow light/dark.
- `js/`: `sites.js`, `network.js`, `layout.js`, `camera.js`, `route.js`, `scene.js`, `panel.js`, `stars.js`, `random.js`, `main.js`.
- `test/`: 20 Node tests (`npm test`): data rules, no collisions at 200 random orbit phases, layout stability, routing, camera fit and convergence, escaping, panel contents, and the static lists matching `SITES`.
- `package.json` (`"type": "module"` only), `_headers` (short cache for `map.css` and `js/*`, `/assets/*` max-age typo fixed), `sitemap.xml` (adds `/sites.html`), `README.md`.

### Decided (see "Direction change" in PLAN.md)

- Orbiting rings instead of fixed positions; the active node's carrier rings stop; hover/focus calms everything.
- Camera follows the live node; node size is capped on screen; parallax is on the star layers only.
- All **[confirm]** defaults in PLAN.md were used as written: `sites.html`, leaf sites use the page panel, the history rule, always-dark map, old card links in the About panel and the two blog posts as `blog` pages.

### Verified (headless Chromium, 1280x800 and 375x812)

- Click site, hub, page: zooms in, panel shows children or "Open page".
- Escape from a page goes back one level through history; Back goes one more; a bad hash lands on the root.
- Tab reaches map nodes after the header; Enter zooms and focuses the panel title; Escape returns focus to the node.
- Reduced motion: nodes hold still. No JavaScript: intro plus a working list of sites.
- No requests to other hosts. No console errors.

### Still open

- **Node list is partial.** `plan.json` could not be fetched from this environment. Nodes beyond the sites come from PLAN.md and the old cards. Descriptions marked `[Paul]` are placeholders, and URLs for pages not linked from the old cards (breadboard, taskanalysis, MYP, edu/ai, make hubs, each game) are guesses following the site's URL pattern.
- **No real media.** Leaf panels show a placeholder.
- **`about.html` not updated yet**, and the old card CSS in `style.css` is now unused. Remove it once the map is accepted.
- Not checked on a real phone or in Safari/Firefox; touch-only behaviour (no hover calm) is untested by hand.
- Labels can still touch at the phone root view when two small sites sit close.
