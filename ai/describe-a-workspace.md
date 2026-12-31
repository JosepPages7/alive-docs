---
title: Describe a workspace
description: How to have ALive AI design a new workspace from a description in the Workspace Studio, and what to check before you share it.
---

# Describe a workspace

**Describe a workspace** designs a new ALive Workspace, with its datasets, views and pages, from the analysis you describe in your own words.

## Describe a new workspace

1. Choose the search icon, enter **ALive Workspace Studio**, and then choose the related link.
2. In the **Workspaces** panel, choose **+** > **Describe a workspace…** (or open a workspace's **…** menu and choose **Describe a workspace…**).
3. In the **Describe a workspace** dialog, describe the analysis: what to see, by what and over which period. Or choose one of the samples: **Sales per customer**, **Inventory per location**, **G/L accounts by month** or **Purchases per vendor**.
4. Choose **Generate**. The assistant works for a while: it looks up table and field definitions, designs the datasets, checks them, and then designs the views and pages.
5. Review the result, and then choose **Keep it**, **Regenerate** or **Discard it**.

> [!IMPORTANT]
> Name tables and fields, but never type customer names, amounts or other business data. The description is sent to the AI provider.

## What the result shows

| Field | What it shows |
|---|---|
| **Plan** | What the AI model built and why: the datasets, the tables and FlowFields they read, and what you enter when the workspace runs. |
| **Datasets** | Each dataset with its tables, fields, what is asked at run, fixed filters and period splits, and the views and pages. |
| **Query Advisor Tips** | The Query Advisor tips the workspace still has. The model saw them and kept its design. Review them in the Query Designer. |
| **Sent to the AI Provider** | How many requests the workspace took and their tokens. Choose the value to see the exact text of the last request. |

**Keep it** saves the result as a new workspace and opens it in the Workspace Studio. Only administrators can run it until you share it. If you don't want it after all, delete it.

## How the assistant designs

- It prefers queries over the FlowFields of master tables, which Business Central calculates efficiently. It writes a script dataset only when a query can't express what you ask, uses an **Append** dataset to stack compatible datasets when needed, and uses a report or financial report only when you ask for one.
- Every proposal goes through the same checks as a workspace you design by hand. When a check fails, the model gets the errors and tries again, up to three times.
- It can't create a [typed table dataset](../analysis/workspace-typed-table-dataset.md). When the analysis needs figures you keep outside Business Central, such as targets, add that dataset yourself in the Workspace Studio.
- It designs views (lists, pivots, charts, KPIs and slicers) and arranges them on pages. When you explicitly ask for a spreadsheet / Sheet view in your prompt, it can also add one **Sheet** view with `=DATASET.HEADERS` and `=DATASET.ROWS` formulas.

## Before you share it

- **Report and financial report datasets**: the assistant doesn't set their options. The dataset line says to choose them with **Report options…** or **Financial report options…** before the first run.
- **Script, report and financial report datasets** have no columns until they run, so the assistant designs no view for them. Run the workspace and add their views.
- Run the workspace and check the figures. The assistant never sees data, so it can't notice that a result looks wrong.

## Tables the assistant can use

By default, the assistant designs over 28 standard tables: Customer, Vendor, Item, G/L Account, Project, Resource, Fixed Asset, Bank Account, Salesperson/Purchaser and Location; FA Depreciation Book; the ledger entries (G/L, customer, vendor, item, value, project, resource, fixed asset and bank account ledger entries); the sales and purchase headers and lines; G/L budget names and entries, dimension values and item categories. The tables of your extensions aren't included until an administrator adds them on the **Tables for New Designs** page. Custom fields on a table in the list are included. To learn more, see [Set up ALive AI](set-up-alive-ai.md#tables-for-new-designs).

To see the tables in your environment, choose **See the tables the assistant can use** in the **Describe a workspace** dialog.

If what you ask needs a table that isn't in the list, the assistant usually ends with "The AI model answered without a workspace:" followed by its answer, which says what data is missing. Ask your administrator to add the table.

## Limits

- Up to 20 requests per **Generate**.
- Up to 5 datasets per workspace, and up to 8 data items per query.
- Up to 12 views on up to 6 pages.

## Related information

- [Improve or explain a workspace](improve-or-explain-a-workspace.md)
- [Suggest views](suggest-views.md)
- [Troubleshoot unfinished AI answers](troubleshoot-unfinished-answers.md)
