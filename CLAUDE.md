# North Castle Historical Society — new website

## What this is
A new public website for the **North Castle Historical Society (NCHS)**, which runs **Smith's Tavern** and three other historic buildings at **440 Bedford Road, Armonk, NY 10504**. It replaces their old Google Sites site (northcastlehistoricalsociety.org), which went stale.

Files (split from the original single `nchs-site.html`; the rendered pages are unchanged):
- `index.html`: markup for all views, plus a small inline error listener that shows a red `.cfg-error` bar if a script fails (usually a typo in `config.js`).
- `styles.css`: all styles.
- `config.js`: the `SITE` object only, a plain-language comment above every field, an example event to copy, no logic.
- `app.js`: rendering, routing, scroll story, tabs, forms.
- `photos/`: real JPEG files (1,000–1,920 px wide).
- `README.md` (volunteer guide) and `SETUP.md` (GitHub Pages and DNS setup).

## Hard requirements (from the owner, Gavin)
- **$0 cost.** No paid hosting, plugins or services. The only existing cost is the domain renewal, which the Society already pays.
- **Easy for volunteers to edit.** Non-technical people must be able to change hours, the note, events, links and photos without touching layout code. All editable content lives in one config file.
- **Feel like a well-made modern website.** Big serif headlines, generous white space, smooth motion.
- **GTA 6–style scroll fades on the home page.** Full-screen photo scenes crossfade as you scroll. Keep this; it's the signature.
- **Real photos only.** No illustrations or drawings.
- **Every link opens the real resource**, never a page on the old NCHS Google Site.
- **Tabs instead of one endless page** (Events, History).
- **Audience:** visitors and members first; researchers and schools second.
- **The home page has an editable message from the Society** ("A note from the tavern") that anyone on the board can rewrite.

## Hosting plan
- **GitHub Pages** (free), static, no build step.
- Point **northcastlehistoricalsociety.org** at it with a `CNAME` file plus DNS records at the registrar. The Society needs to find whoever holds the domain login.
- Volunteers edit `config.js` in GitHub's web editor; saving redeploys.
- Google Sites was the earlier plan but can't do the scroll fades or a single config file, so it's out.

## Site structure (single page, hash-routed views)
| View | Hash | Contents |
|---|---|---|
| Home | `#home` | 7-scene scroll story → note from the tavern → grounds photo strip → "Coming up" (next 3 events) → "From the archive" cards → dark "100% volunteer. No government funding." band |
| Visit | `#visit` | Facts row (hours, tours, address, directions) → "What you'll see": 5 places with photos → Follow the French panel → Groups & schools text + group tour form |
| Events | `#events` | Tabs: Upcoming / Any time / Past → email-list panel |
| History | `#history` | Tabs: Stories (featured "The tavern that ran the town" + timeline) / Research / Video / Revolutionary War / Veterans → research question form |
| Join & Give | `#join` | Membership tiers → Donate band → Partners in Preservation → Volunteer form + book/shop panel |

Navigation: links carry `data-go="view"`; `show(view)` toggles `section.view[hidden]`, updates `aria-current`, and `history.replaceState` sets the hash.

### Scroll story scenes (home)
1. Hero, "Smith's Tavern" (`tavernFront`)
2. "For a century, North Castle came here to vote…" (`grounds`)
3. Smith's Tavern (`tavernSide`)
4. 1798 Quaker Meeting House (`meeting`)
5. Brundage Blacksmith Shop (`smithy`)
6. East Middle Patent Schoolhouse (`school`)
7. "Come see it": hours, address, Plan a visit / Become a member (`tablet`)

How it works:
- `.story` is `--scenes × 100svh` tall with a sticky `.stage` inside (top = header height, which JS measures into `--hh`).
- Each `.layer` is absolutely positioned. On scroll (rAF-throttled), progress `p` sets each layer's opacity (`1 - |p - i| × 1.35`), slides the text up and slowly zooms the photo.
- Side dots show progress; a "Scroll" cue sits at the bottom.
- `prefers-reduced-motion` turns the story into stacked static scenes with no fades.

Other sections fade up as you reach them (IntersectionObserver adds `.seen` to `.reveal`).

## Editable content (`SITE` object, the "EDIT HERE" block)
- `hoursShort`, `addressLine`, `addressFull`, `phone`, `email`
- `note`: title, date, paragraphs[], signedBy (currently "The Trustees of the North Castle Historical Society")
- `links` (named URLs; any button can reference a name):
  - membership / donate / shop → `https://north-castle-historical-society.square.site/` (their current Square store; may move to **Zeffy**, which is free)
  - newsletter → `https://vr2.verticalresponse.com/s/websitesignupform0316201994047am`
  - facebook → `https://www.facebook.com/p/North-Castle-Historical-Society-100057419981130/`
  - newspapers → `http://northcastle.advantage-preservation.com/`
  - booklets → `https://northcastleny.com/207/Historical-Society-Documents`
  - maps → David Rumsey search for "north castle ny"
  - library → `https://www.northcastlelibrary.org/historical-resources/historical_resources.htm`
  - civilWar → library PDF "North Castle's Civil War Soldiers"
  - millerHouse → `http://www.friendsofmillerhouse.org/`
  - followTheFrench → `https://www.travelstorys.com/` (generic; the tour's own page wasn't found)
  - wikipedia → `https://en.wikipedia.org/wiki/Smith_Tavern`
  - maps_directions → Google Maps link for 440 Bedford Road
  - videos: Five Landmarks `https://youtu.be/dE5MXWJUqbA`, PT-19 `https://youtu.be/CQ-4b4d3fZI`
- `events[]`: title, `date` ("YYYY-MM-DD" or ""), mon/day (shown when no date), when, where, desc, button, link. Dated events move to Past automatically; undated ones stay in Upcoming.
- `anytime[]`: docent tours, Follow the French, group tours
- `photos`: photo key → file path (`photos/tavern-front.jpg`). Scenes use `data-photo="key"` in `index.html`; any photo field may also be a path.
- `buildings[]`: name, photo key, text
- `stories[]`, `research[]`, `videos[]`, `revolution[]`, `veterans[]`, `tiers[]`

Forms (group tour, research question, volunteer) build a pre-filled `mailto:` to the Society's email. No backend.

## Photos (`SITE.photos`)
| Key | File | Photo |
|---|---|---|
| `tavernFront` | `tavern-front.jpg` | Smith's Tavern front |
| `tavernSide` | `tavern-side.jpg` | Smith's Tavern side |
| `grounds` | `grounds.jpg` | Panorama of the complex |
| `meeting` | `meeting-house.jpg` | 1798 Quaker Meeting House |
| `smithy` | `blacksmith-shop.jpg` | Brundage Blacksmith Shop |
| `school` | `schoolhouse.jpg` | East Middle Patent Schoolhouse |
| `tablet` | `tavern-tablet.jpg` | Bronze Smith's Tavern tablet |
| `garden` | `herb-garden.jpg` | Herb garden (bee balm) |
| `evening` | `evening-event.jpg` | Event inside the tavern |

Photos outside the scroll story load lazily (`loading="lazy"`).

- Building photos are from **Wikimedia Commons, Category:Smith_Tavern**, by **Walter in NY (CC BY-SA 4.0)** and **Daniel Case (CC BY-SA 3.0)**. **The attribution must stay** (footer + small credit on the story).
- `garden` and `evening` come from the Society's own site.
- The tavern is red clapboard; the accent `--brick:#8E2A31` matches it.

## Design system
- **Fonts:** Fraunces (display/serif, 500–700, tight negative tracking) + Hanken Grotesk (UI/body), from Google Fonts.
- **Light theme:** paper `#FFFFFF`, soft `#F4F2ED`, ink `#161A18`, muted `#4C5450`, rule `#DFDBD3`, green `#1E3B2A` (primary buttons), brick `#8E2A31` (accent, Donate), link `#2C5A40`.
- **Dark mode:** via `prefers-color-scheme`, plus `[data-theme]` overrides.
- **Components:** pill buttons (`.btn`, `.btn-o`, `.btn-b`, `.btn-w`/`.btn-wo` on dark), pill tabs, 22px-radius photos and cards, sticky blurred header, dark band sections `#13241A`.
- **Accessibility:** 48px touch targets, visible focus rings, alt text on every photo, skip link, safe-area insets, reduced-motion support.

## Facts used (verified from sources)
- Smith Tavern history:
  - Harrison Palmer bought the tavern in the early 1790s and sold it to militia captain John Smith in 1797.
  - Smith was elected town clerk in 1798 and served 32 years; postmaster from 1809.
  - The tavern was the only polling place until the 1840s.
  - Samuel Smith succeeded his father as clerk in 1830 and died in 1884.
  - Society headquarters and museum since 1977; National Register of Historic Places, 1983.
- Society: incorporated 1971, chartered by the NYS Board of Regents, 100% volunteer, no government funding. Phone 914-273-4510; email northcastlehistoricalsociety@gmail.com.
- Hours: Wednesdays and Sundays, 2–4 pm (from the old site; **confirm the season**).
- Colonial Craft Days: every Byram Hills 4th grade class, about 5 hours, up to 13 stations.
- Past events:
  - Partners in Preservation dinner, Oct 6, 2025, Fortina, 17 Maple Ave, Armonk.
  - Annual meeting "North Castle: A Revolutionary Town," Apr 6, 2025, Whippoorwill Hall.

## Needs confirming / known gaps
- Winter Walk open house date (December), next annual meeting, next Partners in Preservation dinner.
- Short descriptions of the Meeting House, Blacksmith Shop and herb garden are generic placeholders; the Society should review them.
- Membership tier prices. Tiers show benefits only; all buttons go to the Square store.
- Several outside links are old `http://` addresses (newspapers, Civil War PDF, Miller House). Test each; switch to https where it works.
- Parking and accessibility details for Visit.
- Veteran honor rolls beyond the Civil War (WWI, WWII, Korea/Vietnam) still need moving over.

## Next steps
1. ~~Split the single file~~ Done (Dec 2026). Verified: every view renders identically to the original; dead illustration CSS removed.
2. ~~Make `config.js` foolproof~~ Done.
3. ~~Volunteer `README.md`~~ Done.
4. Set up GitHub Pages and the domain. Steps and DNS records are in `SETUP.md`. `CNAME` is deliberately not committed yet: add it (via Settings → Pages) only once DNS points at GitHub, or the github.io preview redirects to a dead domain.
5. Fix the content gaps above and test every link.
6. Optimize photos: WebP/AVIF with JPEG fallback, `srcset`, lazy-load everything but the first scene.
7. Run Lighthouse (aim for 90+ performance and accessibility). Check the scroll story on iPhone Safari (100svh, sticky).
8. Optional later: move membership, donations and the newsletter to Zeffy (free); show a shared Google Calendar on Events.

## Don't
- Don't add a framework or build step. Volunteers must be able to edit through GitHub's web editor.
- Don't link to pages on the old Google Site.
- Don't remove the photo credits.
- Don't add paid services.
