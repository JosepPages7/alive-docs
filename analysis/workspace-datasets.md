---
title: Add and manage datasets
description: The kinds of workspace datasets, how to add, rename, reorder and delete them, and what the Dataset settings do.
---

# Add and manage datasets

A dataset is one set of rows in a workspace; each dataset gets its rows from exactly one source, and a workspace can combine several datasets.

## Kinds of datasets

In the **ALive Workspace Studio**, choose **Add** in the **Datasets** panel and pick one of these:

| Menu | Gets its rows from |
| --- | --- |
| **Query…** | A query over Business Central tables. See [Query datasets](workspace-query-dataset.md). |
| **Report…** | The data of a Business Central report. See [Report datasets](workspace-report-dataset.md). |
| **Financial report…** | A financial report statement calculated by Business Central. See [Financial report datasets](workspace-financial-report-dataset.md). |
| **Typed table…** | Rows you type or paste from Excel, such as targets that aren't in Business Central. See [Typed table datasets](workspace-typed-table-dataset.md). |
| **Script…** | A script that reads data and adds rows. See [Code datasets (scripts)](workspace-script-dataset.md). |
| **Append…** | The rows of two or more other datasets of the workspace, one after the other. See [Append datasets](workspace-append-dataset.md). |

The kind of a dataset can't be changed after you add it. To use another source, add a new dataset.

## Edit a dataset's source

Choose the pencil on the dataset, or double-click it. Depending on the kind, the pencil is **Edit the query…**, **Edit the code…**, **Report options…**, **Financial report options…**, **Edit the rows…** or **Pick the datasets…**. On a dataset that takes an output of another dataset's script, the pencil is **Edit the script of "\<name\>"…** and opens that script.

When a source change brings new fields, the Studio offers to add them to the layout: choose **Add columns** or **Not now**. Columns you removed earlier aren't offered again.

## Dataset actions

Open the dataset's **⋯** menu (Dataset actions), or right-click the dataset:

| Action | What it does |
| --- | --- |
| **Add a dataset from an output…** | Code datasets only. Adds a dataset that shows another output of the same script. See [Several datasets from one script](workspace-script-dataset.md#several-datasets-from-one-script). |
| **Rename…** | Renames the dataset. Dataset names must be unique in the workspace. |
| **Duplicate** | Adds a copy of the dataset right after it, named "\<name\> (copy)", with the same source, layout columns, settings and translated texts. The default views that show the dataset aren't copied. To copy the whole workspace, use **Save as…** in the workspace menu. |
| **Settings…** | Opens the dataset settings described below. |
| **Move up** / **Move down** | Changes the order of the datasets. |
| **Delete** | Deletes the dataset and the default views that show it. Deleting a script's dataset also deletes the datasets that take its outputs. An append dataset stops appending a deleted dataset. |

## Dataset settings

| Setting | What it does |
| --- | --- |
| **Ask for the report options at run** | Report datasets. Shows the report's request page when a user runs the workspace, filled in with their last options. Off means the options set in the Studio always apply. |
| **Output** | Code datasets. The script output this dataset shows. Pick it in the list of the names the script passes to `Dataset.SetOutput`. **(default)** means the rows the script adds before it chooses any output. |
| **Let users add calculated columns** | Lets users of the viewer add their own calculated columns to the views of this dataset. |
| **Rows in the first message** | How many rows reach the viewer in the first batch. Each next batch doubles, up to 20,000 rows. |
| **Rows read to discover the columns** | Code datasets (and shown for query datasets, which discover columns without scanning rows). How many rows the Studio reads when discovering columns. |
| **Max rows** | The most rows a full run reads (defaults to 1,000,000). Leave blank for no limit. |
| **Only read committed entries** | Query datasets (under **Advanced**). Leaves out uncommitted rows from an in-progress posting. Safer for scheduled snapshots, though slower when a query looks up another table per row. |

A financial report dataset has its switch, **Ask for these options at run**, in its **Financial report options** dialog (the pencil) instead. See [Financial report datasets](workspace-financial-report-dataset.md).

Query and code datasets ask for filters at run on their own: a query asks when it has **Ask at run** fields, a script asks when it has a request page. See [Ask for filters at run](workspace-run-options.md).

## Large datasets and memory

The viewer keeps all the rows of a run in the memory of the user's browser, so that lists, pivots and charts respond without reading the data again. Most workspaces are small enough that nobody notices. A dataset with hundreds of thousands of rows, or several large datasets in one workspace, can make the browser slow. To keep a dataset small:

- Filter it, or let users choose the period with **Ask at run**.
- In a query, turn on [Totals](query-totals.md) when users don't need every entry.
- Include only the fields users need.

**Max rows** is a safety limit, not a filter. A run that reaches it leaves out the rest of the rows, so its totals are incomplete, and the status bar of the viewer shows **truncated**. Be careful when you leave it blank: a run then loads every row it finds.

## Related information

- [Design the layout columns of a dataset](workspace-layout-columns.md)
- [ALive Workspaces overview](workspaces-overview.md)
