---
title: Use the workspace viewer
description: How the workspace viewer is laid out, how to work with view tabs, the side panel, Find, Refresh, the Views menu, export and the status bar.
---

# Use the workspace viewer

The workspace viewer runs a workspace and shows its datasets in views that you can switch, change, filter and export.

The viewer opens when you open a workspace from the **ALive Workspaces** page, from the **ALive Workspaces** action on a card or list, or with **Run** in the Workspace Studio. Its heading reads **ALive Workspace ·** followed by the workspace title.

## The parts of the viewer

| Part | What it's for |
| --- | --- |
| Panes and view tabs | Each tab is a view of one dataset. Choose **+** after the tabs to add a view; with several datasets, you pick which one. When a page has two or more panes, each pane header has a **Maximize** / **Restore** button (never saved). |
| Side panel (right edge) | Three panels: **View** (the mode and its fields), **Filters** and **Calculated**. Choose a button to open its panel and again to close it. Drag the panel's edge to resize it. The panel starts closed in a workspace that has designed views, such as one created from a template, and open in a new blank workspace; after that, each workspace keeps it as you left it. While the side panel is closed, the viewer stays in reading mode (you can't drag tabs between panes or rename/rearrange views until you open a side panel). |
| Buttons at the bottom of the right edge | The **Views** menu, **Refresh** (F5) and **Full screen**. |
| Page tabs (bottom) | Shown when the workspace has two or more pages. |
| Filter bar (top) | Shown when page filters exist. See [Filter views and pages](workspace-filters.md). It also shows **Data as of \<date and time\>** when the workspace opened with your scheduled result; **Refresh** runs it with the current data. See [Schedule a workspace to run in the background](workspace-schedule.md). |
| Details pane | Shows the source rows behind a cell. See [Drill down to source rows and Business Central pages](workspace-drilldown.md). |

A pane shows **Not run yet**, **Running…** or the dataset's error while it has no rows. In a viewer opened from the Studio, a failed script dataset offers **Edit code…** (and **Fix with AI…** when ALive AI is installed). In an online sandbox without Pro, custom workspaces show an **Evaluation · not licensed** stamp per pane.

## View modes

Choose the mode at the top of the **View** panel:

- **List** and **Pivot**: see [List and pivot views](workspace-list-and-pivot.md).
- **Graphics**, **KPI** and **Slicer**: see [Chart, KPI and slicer views](workspace-charts-kpis-slicers.md).
- **Text**: headings, notes and live numbers. See [Text views](workspace-views-and-pages.md#text-views).
- **Sheet**: a spreadsheet of formulas that read every dataset, designed by an administrator. See [The Sheet view](workspace-sheet-view.md).

## The view tab menu

Choose the active tab, or right-click any tab:

| Item | What it does |
| --- | --- |
| **Refresh this dataset** | Runs only this view's dataset again. Shown when the workspace has several datasets. |
| **Maximize** / **Restore** | Temporarily fills the viewer with this pane (shown when a page has two or more panes; never saved). |
| **Rename** / **Duplicate** | Renames or copies the view (available while the side panel is open; you can also double-click the active tab to rename it then). |
| **Panes** / **Pages** | Moves the view to another pane or page (available while the side panel is open). See [Arrange views in panes and pages](workspace-views-and-pages.md). |
| **Find…** | Lists and pivots: searches the view. See [Find a value in a list or pivot](#find-a-value-in-a-list-or-pivot). |
| **Expand all groups** / **Collapse all groups** | For a grouped list. |
| **Reset this view** | Clears the view's settings: it becomes a plain list of the dataset's layout columns, as designed. |
| **Export** | **To Excel** or **To CSV** (requires Business Central's `EXCEL EXPORT ACTION` permission set); a chart also **As an image (PNG)**. |
| **Share this view…** | Lets everyone who may open the workspace add a copy of this view to their own views. Not for slicer and Sheet views. See [Share a view](workspace-shared-views.md). |
| **Delete** | Deletes the view (available while the side panel is open; the last view can't be deleted). |

The tab menu of a Sheet view is shown only while the side panel is open and offers **Rename**, **Panes**, **Pages** and **Delete**.

## Find a value in a list or pivot

1. Press Ctrl+F, or choose **Find…** in the view's tab menu.
2. Type the text you're looking for. The first match is selected, and the bar shows its place, such as **1 of 7**.
3. Press Enter for the next match, Shift+Enter for the previous one and Esc to close the bar.

Find looks at the texts as they're shown and ignores case and accents. It also finds rows inside closed groups; press Enter to open the group. It moves the selection and never filters the rows. To show only some rows, use a [filter](workspace-filters.md).

Find doesn't look in a list's column titles and grand total, or in the values of a pivot's closed rows.

## The Views menu

| Item | Who | What it does |
| --- | --- | --- |
| **Run options…** | Everyone | Runs the workspace again and asks for its filters first. See [Ask for filters at run](workspace-run-options.md). |
| **Ask a question…** | The same users as **Suggest views…** | Opens a box where you type a question about the loaded data. ALive AI answers with one filtered view. See [Ask a question](../ai/ask-a-question.md). |
| **Suggest views…** | Administrators, or users with **ALive Workspaces Suggest Views** + **ALive AI User** (when ALive AI is installed) | Asks ALive AI to propose list, pivot, chart, KPI, and slicer views for a dataset. See [Suggest views](../ai/suggest-views.md). |
| **Save as default views for all users…** | Administrators, in a viewer opened from the Studio | Saves the current views, panes and pages as everyone's starting point. |
| **New page** | Everyone | Adds a page with a new view. |
| **Shared views…** | Everyone | Lists the views that users of this workspace share, and adds a copy of one to your own views. See [Share a view](workspace-shared-views.md). |
| **Reset the pane layout** | Administrators, in a viewer opened from the Studio | Puts every view of the page back in one pane. |
| **Reset my views…** | Everyone | Discards your own view changes and returns to the default views. |

Your changes to views, panes and pages are saved for you automatically.

## Export

**To Excel** and **To CSV** require Business Central's **`EXCEL EXPORT ACTION`** permission set. **To Excel** exports the view's values with their number formats, so Excel can calculate with them. **To CSV** exports the text as shown. A **Graphics** or **KPI** view exports the data it shows as a table: its fields, filters and Top / Bottom limits, one row per member. With **Show periods without data** on, the added periods are rows without values. A **Graphics** view also exports **As an image (PNG)**. **Slicer**, **Text** and **Sheet** views have no export. The Details pane has its own **Export**. In an online sandbox without Pro, custom workspace exports include an evaluation note.

## Status bar

When the designer turned on **Show the status bar** in the workspace settings, a status bar shows the datasets, rows, failed datasets, run time and companies. When the active view is filtered, it shows how many of the rows the view shows. For code datasets, **Script output** shows what the script wrote to its console.

## Keyboard

| Key | Action |
| --- | --- |
| F5 | Refresh. |
| Ctrl+F | Find in the active list or pivot. |
| Esc | Restores a maximized Details pane or maximized view pane first; otherwise closes the viewer (unless a field, dialog, or menu has the focus). |

## On a phone

On a phone, or in any narrow window, the viewer adapts:

- Each page shows its views in one pane, one view at a time. Choose a view's tab to switch. The panes you set up on a wider screen come back there.
- Sheet views are desktop-only and show a message to open the workspace on a wider screen.
- The side panel opens over the views. Choose the arrow at its top to close it.
- Touch and hold a list cell, a pivot value, a group row, a chart mark or a KPI tile to open its menu, as a right-click does on a computer.

## Related information

- [ALive Workspaces overview](workspaces-overview.md)
- [Filter views and pages](workspace-filters.md)
- [Share a view](workspace-shared-views.md)
