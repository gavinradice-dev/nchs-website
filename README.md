# Editing the North Castle Historical Society website

This guide is for volunteers. You don't need to know anything about websites to use it.

## What's in here

| File or folder | What it is | Do you edit it? |
|---|---|---|
| `config.js` | All the words, hours, events, links and photo names | **Yes. This is the only file you need.** |
| `photos` | The photos on the site | Yes, to add or swap a photo |
| `index.html`, `styles.css`, `app.js` | The page layout and design | No |
| `SETUP.md` | One-time setup notes for whoever manages the site | No |

Every change you save is recorded with your name and the date, and any change can be undone. You can't break anything permanently.

## Before you start

You need a free GitHub account, and the website's manager needs to add you to the Society's project. Once that's done, you'll see a pencil icon when you open `config.js`.

## The three rules for config.js

1. **Change only the words between the "double quotes".** Leave the quote marks, commas and brackets where they are.
2. **Never type a plain `"` inside your words.** Use curly quotes “ ” or ’ instead. A plain apostrophe `'` is fine.
3. **Lines that start with `//` are notes for you.** The website ignores them.

## Making any change

1. Open the Society's project on github.com and click **config.js**.
2. Click the **pencil icon** (Edit this file) at the top right of the file.
3. Find what you want to change. Click inside the editor and press **Ctrl+F** (Windows) or **Cmd+F** (Mac) to search.
4. Make your change.
5. Click the green **Commit changes…** button. Write a short note such as "Winter hours", then click **Commit changes**.
6. Wait about a minute, then reload the website to check.

## Changing the hours

Find `hoursShort:` near the top and change the words, for example:

```
hoursShort: "Sundays, 1–4 pm",
```

The hours also appear in the "Docent-led tours" entry under `anytime:`. Change them there too.

## Rewriting the note from the tavern

Find `note:`. Change the `title`, the `date` (for example `"March 2027"`), the `paragraphs` and `signedBy`.

Each paragraph sits in its own quotes, with a comma between paragraphs:

```
paragraphs: [
  "First paragraph.",
  "Second paragraph."
],
```

## Adding an event

1. Find the line `events: [`.
2. Just above it is an example event with `//` at the start of each line. Copy the lines from `{` to `},`.
3. Paste them on the line right under `events: [`.
4. Delete the `//` at the start of each pasted line.
5. Fill it in.

- **date:** write it as year-month-day, like `"2027-04-11"` for April 11, 2027. The day after the event, it moves to **Past** by itself. The home page shows the next three upcoming events.
- **No date yet?** Leave `date: ""` and put a short month and day in `mon` and `day`, like `"DEC"` and `"—"`. Events without a date stay under Upcoming until you add a date or remove them.
- **button** and **link:** the button's words and where it goes. The link can be a name from the `links:` list (like `"newsletter"`) or a full web address starting with `https://`. Leave both as `""` for no button.

Every event ends with `},`. A comma after the last event is fine.

## Removing an event

Delete everything from that event's `{` to its `},`. Past events can stay; they show under the **Past** tab.

## Changing a link

Find `links:`. Paste the new address between the quotes. Every button that uses that link updates at once. For example, if donations move to Zeffy, change `donate:` and every Donate button follows.

## Adding or swapping a photo

Use real photos only, and only ones the Society may use.

1. Name the file in lowercase with dashes and no spaces, like `winter-walk-2026.jpg`. JPEG photos about 1600–2000 pixels wide work best.
2. Open the **photos** folder on GitHub, click **Add file → Upload files**, drag the photo in, and click **Commit changes**.
3. In `config.js`, find `photos:` and change the file name for the spot you're replacing, for example:

```
evening: "photos/winter-walk-2026.jpg",
```

The photo credits at the bottom of the page must stay. If you replace one of the Wikimedia building photos, tell the website manager so the credit can be updated.

## Fixing a mistake

If the site shows a **red bar** at the top, or part of a page goes blank, the last change to `config.js` has a typo.

1. If the red bar names a line, open `config.js` and look at that line and the lines just above it for a missing comma, a missing quote mark, or a plain `"` typed inside words.
2. Still stuck? Put the file back the way it was:
   1. Open `config.js` and click **History**.
   2. Click the change *before* yours.
   3. Open `config.js` as it was then, and copy all of its text with the **Copy raw file** button.
   4. Edit the current `config.js`, select all, paste, and commit.

Your mistake is still in the history, so nothing is lost.

## What's not in config.js

The wording of the home page photo scenes, the page introductions, the volunteer checklist and the tavern story on the History page are part of the layout (`index.html`). Ask the website manager to change those.
