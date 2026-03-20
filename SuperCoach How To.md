# SuperCoach Tools — How To

## Overview

You have two tools that work together:

- **SuperCoach.js** — A browser console script that extracts player data from the SuperCoach website and downloads it as a CSV file.
- **SuperCoach.xlsx** — An Excel spreadsheet with player data, breakeven analysis, cash cow tracking, and falling premium alerts.

The weekly workflow is: **Extract → Upload → Rebuild**.

---

## Part 1 — Extract data with SuperCoach.js

### Step 1 — Log in to SuperCoach

Go to [supercoach.com.au](https://www.supercoach.com.au) and log in. Navigate to the **Players** page (CLASSIC > PLAYERS).

### Step 2 — Open browser DevTools

- **Windows/Linux:** Press `F12` or `Ctrl + Shift + I`
- **Mac:** Press `Cmd + Option + I`

### Step 3 — Go to the Console tab

Click the **Console** tab at the top of the DevTools panel.

### Step 4 — Allow pasting (first time only)

Chrome will show a warning asking you to type `allow pasting` and press Enter. Do that — it's a one-time Chrome security measure.

### Step 5 — Paste the script

Open `SuperCoach.js` in a text editor, select all, copy, paste into the Console, and press **Enter**.

### Step 6 — Wait for the download

You should see:

```
🏈 SC Data Extractor v5 — Accurate BEs...
Fetched 792 players
✅ CSV downloaded with 792 players and accurate BEs!
```

A file called `sc_full_data_YYYY-MM-DD.csv` will download to your Downloads folder.

---

## Part 2 — Rebuild SuperCoach.xlsx spreadsheet

### Step 1 — Open this Claude project

Go to the Claude project where SuperCoach.xlsx lives.

### Step 2 — Upload the CSV

Attach the `sc_full_data_YYYY-MM-DD.csv` file you just downloaded.

### Step 3 — Ask Claude to rebuild

Use a prompt like:

> Here's the latest SuperCoach data CSV. Please rebuild SuperCoach.xlsx with this updated data.

Claude will parse the CSV, apply the correct breakeven formula, and regenerate the spreadsheet with fresh round data.

### Step 4 — Use the spreadsheet

The rebuilt SuperCoach.xlsx will contain these tabs:

- **All Players** — 792 players with price, games, average, breakeven, avg vs BE, direction (rising/falling), previous average, and value (pts per $100k). Auto-filtered and colour-coded.
- **Cash Cows (Rising)** — Players under $350k whose average is above their breakeven. Sorted by biggest Avg vs BE gap. Includes estimated dollar earning per round.
- **Falling Premiums** — Players $400k+ whose average is below their breakeven. Sorted by biggest underperformers. Includes estimated dollar loss per round.
- **BE Formula** — Reference sheet documenting the reverse-engineered breakeven formula.

---

## When to run

Run this workflow **once per round**, ideally after all games are completed and scores are finalised. This ensures prices, points, and breakevens are up to date.

---

## What the CSV includes

Name, team, position, price, games, total points, average, breakeven, avg vs BE, price direction, previous average, previous games, avg3, avg5, ownership %, upcoming opponents (Rds 2–4) with home/away, next venue, venue average, opponent average, price change, total price change, kicks, handballs, marks, tackles, goals, behinds, hitouts, minutes played, points per minute, injury status, active status.

---

## Breakeven formula reference

The tools use the reverse-engineered 2026 breakeven formula:

| Games played | Formula | Accuracy |
|---|---|---|
| 2+ games | `floor(Price ÷ 1760) − Total Points` | 100% exact |
| 1 game | `ceil(2 × Price ÷ 5280) − Total Points` | 93% exact, 100% within ±1 |
| 0 games (DNP) | `round(3 × Price ÷ 5280)` | Estimate only |

The magic number **5280** (or 1760 per game) may change as the season progresses. Worth re-verifying after Round 3 when prices first move — compare a few players' calculated BEs against the SuperCoach website to confirm.

---

## Troubleshooting

**"Unexpected end of JSON input" error**
→ Your session may have expired. Refresh the SuperCoach page, make sure you're logged in, then try again.

**No file downloads**
→ Check your browser isn't blocking downloads. Try allowing pop-ups for supercoach.com.au.

**Fewer players than expected**
→ Try refreshing the page and running the script again. You should get ~790 players.

**Script won't paste**
→ Type `allow pasting` in the Console first and press Enter, then paste the script.

**Spreadsheet shows old data**
→ Make sure you uploaded the new CSV and asked Claude to rebuild. The spreadsheet needs to be regenerated each round with fresh data.
