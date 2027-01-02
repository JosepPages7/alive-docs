---
title: Create a workspace in the Workspace Studio
description: How workspace administrators create, set up and run a workspace in the ALive Workspace Studio.
---

# Create a workspace in the Workspace Studio

The **ALive Workspace Studio** is where workspace administrators create workspaces, add their datasets and design their layout columns.

You need the **ALive Workspaces Admin** permission set (or SUPER) to open the Studio.

## The parts of the Studio

| Part | What it's for |
| --- | --- |
| **Workspaces** panel (left) | Lists every workspace, grouped under foldable headers when any workspace has a **Group**. Select one to open it. When no workspace exists yet, the Studio shows a welcome card pointing to **+**. The open workspace has a **…** button with all its actions; right-click another workspace for its actions. |
| Toolbar | The green **Run** button, the open workspace's **…** (Workspace actions) button, the workspace name (a dot means the last change couldn't be saved), problem warnings, full screen, and **?** (Help). |
| **Datasets** panel | The datasets of the open workspace. |
| Layout columns | The columns of the selected dataset. |
| **Column properties** panel (right) | The properties of the selected layout column. |

## Create a workspace

1. Choose the search icon, enter **ALive Workspace Studio**, and then choose the related link.
2. In the **Workspaces** panel, choose **+**, and then choose **Blank workspace**. To start from a ready-made workspace, choose **From a template…** instead, and then choose a template in the **New from a template** dialog. See [Starter templates](workspace-templates.md). To start from your company's own financial reports, such as the balance sheet or the income statement, choose **From a financial report…**. See [Financial report datasets](workspace-financial-report-dataset.md).
3. The new workspace is named **New** (or **New 2**, and so on). To rename it, double-click its name, or select it and press F2.
4. In the **Datasets** panel, choose **Add** and pick the kind of dataset: a query, a script, a report, a financial report, a table you type or paste, or an append of other datasets. See [Add and manage datasets](workspace-datasets.md).
5. Adjust the layout columns of each dataset. See [Design the layout columns of a dataset](workspace-layout-columns.md).
6. Open the workspace menu (**…**), choose **Settings…**, and fill in the workspace settings described below.
7. Choose **Run** (F5) to open the workspace in the viewer.
8. In the viewer, arrange the views. Then open the **Views** menu at the bottom of the right edge and choose **Save as default views for all users…**. See [Arrange views in panes and pages](workspace-views-and-pages.md).
9. Share the workspace: in the workspace menu, choose **Permissions…**. See [Who can see and run workspaces](workspace-permissions.md).

There's no **Save** step: every change is saved as you make it. See [Changes are saved as you make them](#changes-are-saved-as-you-make-them).

A new workspace can only be run by administrators until you share it.

## Workspace settings

Open the workspace menu (**…**) and choose **Settings…**. Choosing **OK** saves the workspace.

| Setting | What it does |
| --- | --- |
| **Title** | Shown as the viewer heading and in the **ALive Workspaces** list. Blank means the workspace name is used. |
| **Description** | Shown next to the title in the **ALive Workspaces** list. |
| **Group** | Free text (with suggestions from groups already in use) that organizes workspaces into collapsible sections in the **ALive Workspaces** list, the Role Center part, and the Studio's **Workspaces** panel. Blank places the workspace under **Other** once any workspace uses a group. |
| **Default period at run** | The **Period** the run dialog starts with, such as **This fiscal year**. When set, the dialog opens even when only one dataset asks for dates. Each user's last choice wins. See [Ask for filters at run](workspace-run-options.md). |
| **Show the status bar (rows, time, statistics)** | Shows a status bar in the viewer with the row counts, the run time and other statistics. Off by default. |
| **Script statement limit** | Under **Viewer**: the maximum number of statements one run of a Code dataset's script may execute, to stop runaway loops. Leave blank for no limit. |
| **Chart colors** | The colors of every chart in the workspace that has no colors of its own: **Default**, **Warm**, **Cool**, **Muted**, **Shades of one color** or **Color-blind safe**. See [Chart colors](workspace-charts-kpis-slicers.md#chart-colors). |
| **Open from (card and list)** | One check box per kind of record, such as Customer or Item. When checked, the **ALive Workspaces** action on that card and list opens this workspace filtered to the record. See [Open a workspace from a card or list](workspace-open-in-context.md). |
| **Snapshot size limit (MB)** | Under **Scheduled runs**: the most one user's scheduled result of this workspace may take, compressed. A larger one fails and the previous one stays. Blank means 50 MB. See [Schedule a workspace to run in the background](workspace-schedule.md). |

When you edit a template workspace's data sources on the Free plan, the Studio shows a plan notice; choose **Restore the template** to revert its data sources back to the shipped template if needed.

## Changes are saved as you make them

The Studio saves every change to the workspace right away. You can switch to another workspace or close the page at any time. Press Ctrl+S, and the Studio confirms it: **Changes are saved as you make them.**

> [!IMPORTANT]
> Users who run the workspace get your changes the next time they run it. To rework a workspace that people use, choose **Duplicate…** in the workspace menu first and work on the copy.

Some windows keep your changes to themselves until you save or choose **OK**: the Query Designer, the code editor, and the typed table and **Translations** dialogs. If you close one of them with changes, you're asked whether to discard them. If you don't discard them, they're kept and the workspace is saved.

### Undo your changes

To go back to the workspace as it was when you opened it, open the workspace menu (**…**), choose **Undo all changes since opening…**, and confirm. Users who run the workspace get that version back.

You can undo only until you close the Studio or open another workspace. If there's nothing to undo, you see **The workspace has not changed since you opened it.**

### If a change can't be saved

A message under the toolbar says why, and a dot appears before the workspace name. The Studio tries again with your next change. If you leave the workspace before that, you're asked whether to continue without your last changes.

You're also asked what to do when someone else changed, renamed or deleted the workspace after you opened it. See [Troubleshoot opening and saving workspaces](workspace-troubleshooting-access.md#saving-and-naming).

## With the ALive AI app

If the ALive AI app is installed and enabled, the **+** menu and the workspace menu also offer **Describe a workspace…**, and the workspace menu offers **Improve this workspace…** and **Explain this workspace…**.

## Related information

- [Manage workspaces](workspace-manage.md)
- [Troubleshoot opening and saving workspaces](workspace-troubleshooting-access.md)
