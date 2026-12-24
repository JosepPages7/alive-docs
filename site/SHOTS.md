# Landing page media: screen recordings and screenshots

The page shows short **muted clips** where it explains how ALive Analysis
works, and **still screenshots** for the rest. Until a file exists, the build
shows a placeholder; the page does not go public with one.

Claude's browser captures at most 800 px wide, too blurry for the page
(owner, 2026-11-22: "the quality of image matters"). So the owner records and
screenshots on their own screen, and Claude crops, edits and converts.

## Recording setup (all clips)

- The Docker container `bcserver`: `http://bcserver/BC/?tenant=default`,
  company CRONUS International Ltd., English, light theme. It has 22 months
  of sales (Jan 2025 - Nov 2026) plus demo data added for these shots: a G/L
  budget "2026", bank balances, project usage and the demo extension
  "Customer Segments (demo)" (2026-12-06).
- Run the CEO dashboard with the period **Fiscal year**; the other
  templates with their default period.
- Press F11, then wait about 3 seconds before capturing: the browser's
  full-screen notice shows until then.
- Browser maximized, zoom 100 %, bookmarks bar and extensions hidden, nothing
  personal on screen (the user menu stays closed).
- Snipping Tool, **Win + Shift + R**, drag the region over the page area (not
  the browser tabs or address bar). Windows records at the screen's real
  pixels, which is what makes the clip sharp: do not record a smaller window.
- Move the mouse slowly, stay still about 2 seconds at the start, after each
  click and at the end. A wrong click is fine: Claude cuts it.
- Save each take as `<clip>-take.mp4` in `site/footage/` (git-ignored).

Claude then crops it to 16:9, trims, adds slow zooms on the clicks with
HyperFrames, and writes `assets/landing/video/<clip>.mp4` (H.264, 1600 × 900)
plus a `<clip>.webp` poster. No text is burned in: the page's caption under
each clip is translated, so one clip serves every language.

## The clips

| Clip | Length | Page section | What to do |
|---|---|---|---|
| `slice` | 10-15 s | Features | CEO dashboard, **Sales** page. Click salesperson **JO** in the Salesperson slicer; wait. Click **The Cannon Group PLC** in the By country treemap; wait. Click **Clear** in the slicer. |
| `drill` | 15-20 s | Features | Same page, the **Customers** pivot by Country/Region. Right-click **DE**'s sales, choose **Show source rows**; wait. Click a customer number in the rows; Business Central opens the Customers list; wait. |
| `context` | 15-20 s | Features | DONE 2026-12-07: **Adatum Corporation**'s card, Related > **ALive Workspaces**, **Sales analysis**, OK in its run dialog; the result with the customer in the context chip. |
| `design` | 15-20 s | For the administrator | DONE 2026-12-07: Workspace Studio on **Inventory by location** (its query joins Location, Item and Item Category; the CEO dashboard's has no join). Open the **Stock by location** query, **Run** in the Query Designer, close it, **Run** the workspace. |
| `ai` | 20-25 s | ALive AI | DONE 2026-12-07 (replaces the request log still): Studio, Add > Describe a workspace, a prompt, Generate, the plan and "Sent to the AI provider", Keep it, Run. |

The hero clip is cut from `slice` and `drill`, so it needs no recording of
its own.

## Still screenshots

Full screen at the screen's real resolution (Win + Shift + S, window mode),
saved as PNG in `site/footage/`; Claude crops to 1600 × 900 and converts to
`assets/landing/<name>-1600.webp` and `<name>-800.webp`.

| File name | Where | What must be visible | Page section |
|---|---|---|---|
| `ceo-dashboard` | CEO dashboard, Overview page, run | The KPI tiles and the charts, no dialog open. Also the hero clip's poster. | Hero |
| `templates` | Workspace Studio, Add > New from a template (retaken 2026-12-07; 2026-12-24: the dialog redrawn at 2x from the Studio add-in with the 55 templates, over the same BC page) | The gallery: the areas with their counts, several template cards with their Fast / Reads entries badges. | Templates |
| `sheet` | Sales scorecard (template, it has a Sheet view), run | The Sheet view with formulas showing figures; a cell selected so its `DATASET.*` formula shows in the formula bar. | Sheet |
| `extension-fields` | Workspace Studio, a query dataset, Query Designer | A table that another extension adds (an AppSource app or your own, not Microsoft's), joined to a standard table, its fields in the grid. Install a small demo extension in Docker if none exists. | Your extensions' tables |
| `script-editor` | Workspace Studio, a template copy with a script dataset (for example ABC analysis) | The script in the editor, with the IntelliSense list open on a record variable. | Scripts |

### Template gallery (8 shots, same rules)

Each template run, a typical view, no dialog: `tpl-financial-ratios`,
`tpl-actual-vs-budget`, `tpl-aging`, `tpl-sales-analysis`,
`tpl-sales-scorecard`, `tpl-abc-analysis`, `tpl-purchase-analysis`,
`tpl-projects`. They open full size from the Templates section.

## Later, for each extra language

The same clips and shots in that language's BC (Spanish once the Spanish BC
smoke test is done). The page uses the English ones until then.
