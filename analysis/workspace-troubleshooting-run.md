---
title: Troubleshoot running workspaces
description: The messages that can appear when a workspace or one of its datasets runs, what causes them and how to fix them.
---

# Troubleshoot running workspaces

Find the message you see, then follow the fix. Parts in angle brackets, such as \<name\>, are replaced by the names from your workspace.

When one dataset fails, its views show the error and the other datasets still load. Fix the cause, then choose **Refresh** (F5) or **Refresh this dataset** on the view tab.

Administrators can look for problems in every saved workspace at once. See [Check all workspaces](workspace-manage.md#check-all-workspaces).

## The workspace or a dataset isn't ready

### The workspace has no dataset yet: add one in the Workspace Studio.

Also shown as **This workspace has no dataset yet. Add one in the Workspace Studio.** An administrator adds a dataset. See [Add and manage datasets](workspace-datasets.md).

### The dataset "\<name\>" has no data source yet: design a query, write the code, type a table or pick a report or a financial report first.

Choose the pencil on the dataset in the Studio and set up its source.

### The report of the dataset "\<name\>" has no columns yet: open its report options (the pencil) to detect them.

### The financial report of the dataset "\<name\>" has no columns yet: open its options (the pencil) to detect them.

The dataset was created without its options, for example by an assistant. Choose the pencil and choose **OK** in the options to detect the columns.

### Cannot run: a column references a missing source column - \<column\>. Delete it or pick another source column.

The source no longer has a column the layout uses. In the Studio, delete the layout column marked **(missing)** or pick another **Source column**.

### The dataset "\<name\>" takes an output of a script the workspace no longer has: pick its script again in the Workspace Studio.

The code dataset whose script fed this dataset was deleted. Delete this dataset, or add it again from another code dataset's **⋯** menu with **Add a dataset from an output…**.

### The script of the dataset "\<name\>" has no output "\<output\>": call Dataset.SetOutput('\<output\>') before its columns and rows.

The dataset takes an output that the script didn't write in this run, for example because the name is spelled differently or the code that calls `Dataset.SetOutput` didn't run. Correct the name in the script, or pick another output in **Output** in the dataset's **Settings…**. See [Several datasets from one script](workspace-script-dataset.md#several-datasets-from-one-script).

### Its datasets have not run.

An append dataset shows this when none of the datasets it appends has rows: they failed or the run was cancelled. Fix the error of those datasets, and then choose **Refresh**. See [Append datasets](workspace-append-dataset.md).

### The dataset "\<name\>" appends other datasets: it has no run of its own (the viewer builds it from their rows).

An append dataset can't run by itself; the workspace runs the datasets it appends. Open the workspace in the viewer to see it.

## Permissions and scripts

### You do not have permission to read table \<table\>.

Your Business Central permissions don't allow you to read a table the dataset uses. Ask your administrator for read access.

### SandboxViolation: \<statement\> is not allowed in sandboxed scripts - persisted data cannot be created, modified or deleted at line \<n\>

Workspace scripts can't write to the database or run Business Central objects. Use `temporary` records for in-memory buffers instead. See [Troubleshoot scripts](script-troubleshooting.md).

### StepLimit: the script was stopped after \<limit\> statements at line \<n\>

The script hit the workspace's **Script statement limit** (often an infinite loop). Check the script's loops, or raise **Script statement limit** in **Workspace settings**. See [Troubleshoot scripts](script-troubleshooting.md).

### This is a custom workspace, and running it needs the ALive Pro plan.

In an online production environment, custom workspaces require the **ALive Pro** plan. See [Troubleshoot opening and saving workspaces](workspace-troubleshooting-access.md).

## Reports and financial reports

For messages of report and financial report datasets, see [Troubleshoot report and financial report datasets](workspace-troubleshooting-reports.md).

## Typed tables

For messages of typed table datasets, see [Typed table datasets](workspace-typed-table-dataset.md#messages-when-the-workspace-runs).

## Run dialog

| Message | Fix |
| --- | --- |
| Enter the first and the last date of the period, the first on or before the last. | Fill in **From** and **To**. |
| Enter the date filter of the period, for example 010125..T. | Fill in **Date filter**. |
| A financial report of this workspace takes the period: enter one range of dates, without \|. | Use one range, such as `010125..311225`. |
| Select the companies, or choose another option. | Fill in **Company filter**, or choose another **Companies** option. |

## In the views

| What you see | Cause and fix |
| --- | --- |
| **#ERROR** in a cell | A calculated column's formula fails on that row. Edit the formula. |
| **Drill-down is not available for multi-company queries.** | Rows from several companies can't open one company's page. |
| The browser is slow, or the page stops responding | The workspace loads more rows than the browser's memory can handle well. Run it for a shorter period or with more filters, and close browser tabs you don't need. If it keeps happening, ask your administrator to make the datasets smaller. See [Large datasets and memory](workspace-datasets.md#large-datasets-and-memory). |
| **Too many tiles** | A KPI view would show over 500 tiles. Pick a coarser **Tiles by** field. |
| **The workspace could not be started. Please try again, and contact your administrator if it keeps happening.** | Close the viewer and open the workspace again. |

## Related information

- [Troubleshoot scripts](script-troubleshooting.md)
- [Ask for filters at run](workspace-run-options.md)
- [Troubleshoot opening and saving workspaces](workspace-troubleshooting-access.md)
- [Troubleshoot report and financial report datasets](workspace-troubleshooting-reports.md)
