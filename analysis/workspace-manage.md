---
title: Manage workspaces
description: How to rename, copy, delete, export, import, check and translate workspaces in the ALive Workspace Studio.
---

# Manage workspaces

Workspace administrators rename, copy, delete, export, import, check and translate workspaces from the **Workspaces** panel of the **ALive Workspace Studio**.

The actions are on the workspace menu: the **…** button of the open workspace (both in the **Workspaces** panel and next to **Run** in the toolbar). Right-click any other workspace for **Rename**, **Delete**, **Permissions…** and **Export…**.

## Rename a workspace

Double-click the name, or select it and press F2, then type the new name and press Enter. You can also choose **Rename** in the workspace menu.

A name can't contain any of these characters: `\ / : * ? " < > |`, and no two workspaces can have the same name, whatever the capitalization. The workspace keeps its permissions, its [shared views](workspace-shared-views.md) and every user's saved views when you rename it.

## Copy a workspace

Choose **Duplicate…** in the workspace menu and enter a name. The Studio creates a new workspace from the one on screen and opens it. What you change from then on is saved in the copy, and the original stays as it is.

The copy has no permissions, so only administrators can run it until you share it. Its title is cleared, so it shows its own name. Shared views and users' saved views stay with the original.

## Delete a workspace

Choose **Delete** and confirm. The workspace's permissions, its shared views and every user's saved views of it are deleted too.

## Export workspaces

1. Choose **Export…**.
2. In the **Export workspaces** dialog, select the workspaces. Use the filter box, **Select all** and **Select none** to pick them.
3. Choose **Export**.

You get a .zip file named after the workspace, or **ALiveWorkspaces** followed by the date and time for several workspaces. The file contains each workspace's design, including its default views and translations. Permissions, shared views and users' own views aren't exported.

## Import workspaces

1. Choose **Import…** in the workspace menu, or choose **+** > **Import…**.
2. Select the .zip file.
3. If a workspace with the same name exists, you're asked whether to overwrite it. With several existing names, choose **Overwrite all**, **Skip existing (import only new)** or **Ask for each**.

A message reports how many workspaces were inserted, modified and skipped. A newly imported workspace has no permissions, so share it before users can run it. An overwritten workspace keeps its permissions, and its users start again from the imported default views.

The Studio then checks the workspaces it imported, in the same way as [Check all workspaces](#check-all-workspaces). If one of them uses something this environment doesn't have, such as a table or a report of an extension that isn't installed, the **Workspaces with problems** list opens. The workspaces are imported all the same, so you can install what is missing afterwards, or select a line and choose **OK** to fix it.

## Check all workspaces

A workspace can stop working without anyone changing it, for example when an extension is uninstalled or an update removes a field or a report. Check all workspaces at once to find the problems before your users do.

1. Choose **Check all workspaces…** in the workspace menu. A window shows which workspace is being checked.
2. The **Workspaces with problems** list shows each problem with its workspace and dataset. A blank dataset means the problem is in the workspace itself.
3. To fix a problem, select its line and choose **OK**. The Studio opens that workspace and selects the dataset with the problem. The fix is saved as you make it.

If nothing is wrong, you see **No problems found. Workspaces checked: \<n\>.** instead of the list.

The check doesn't run the workspaces and doesn't read your business data, so it doesn't need the **ALive Pro** plan. Keep in mind:

- It uses the current company and your own permissions. A financial report that exists only in another company is listed as missing.
- It doesn't find wrong figures, errors that appear only when a workspace runs, or views and calculated columns that use a column that no longer exists.

| Problem | What to do |
| --- | --- |
| **Table \<number\> of data item \<name\> does not exist (anymore) or is not a normal table.** **Field \<number\> of data item \<name\> no longer exists in table \<table\>.** | Choose the pencil on the dataset and remove or replace the table or field, or install the missing extension again. For other query messages, see [Query errors](query-run-errors.md). |
| **Line \<n\>: \<message\>** | The script has an error on that line. Choose the pencil on the dataset and correct it. See [Troubleshoot scripts](script-troubleshooting.md). |
| **Report \<number\> does not exist or returns no data (a processing-only report).** | Install the missing extension again, or delete the dataset and add one with another report. |
| **There is no financial report \<name\>.** | It was deleted or renamed, or it exists only in another company. If it's gone, delete the dataset and add one with another financial report. |
| **The dataset has no query.** **The dataset has no script.** **The dataset has no report.** **The dataset has no financial report.** | The dataset was never set up. Choose its pencil to finish it, or delete the dataset. |
| **An Append dataset stacks two or more datasets of the workspace (and no other Append dataset).** | Choose the pencil on the dataset and pick at least two datasets. |
| **The dataset takes an output of dataset "\<dataset\>", which is not a code dataset with its own script.** | The dataset whose script it used is gone. Delete this dataset, or add it again from another code dataset. |
| Messages about a typed table | See [Typed table datasets](workspace-typed-table-dataset.md#messages-when-the-workspace-runs). |
| **A workspace has at most one Sheet view.** | Open the workspace and change something in it, such as its description. The Studio keeps the first Sheet view and saves the workspace. |
| **The workspace definition is not valid JSON.** | The workspace can't be opened. Delete it, and then import it again or create a new one. |

## Translate a workspace

The texts you write in a workspace can be shown in each user's Business Central language.

1. Choose **Translations…** in the workspace menu.
2. Choose **Add language** and enter a language code such as **es**, **de** or **fr-CA**. The code **es** also covers regional variants such as es-MX.
3. Enter the translations of the title, description, group, dataset names, column titles, default view and page names, Text view content, Sheet view tab names and typed cell labels, calculated and script text column values (use **Add value…** for script outputs), script request page captions, and script message/error texts. A blank cell shows the text as written.
4. Choose **OK**. This saves the workspace.

If you close the dialog another way after a change, you're asked **Discard changes?** Choose **Discard** to lose the changes, or **Keep** to save them with the workspace.

The workspace name, Business Central's own captions, and users' own views aren't translated.

## Related information

- [Create a workspace in the Workspace Studio](workspace-studio.md)
- [Who can see and run workspaces](workspace-permissions.md)
