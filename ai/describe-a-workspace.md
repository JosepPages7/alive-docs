---
title: Describe a workspace
description: How to have ALive AI design a new workspace from a description or from pictures of a sample in the Workspace Studio, and what to check before you share it.
---

# Describe a workspace

**Describe a workspace** designs a new ALive Workspace, with its datasets, views and pages, from the analysis you describe in your own words.

## Describe a new workspace

1. Choose the search icon, enter **ALive Workspace Studio**, and then choose the related link.
2. In the **Workspaces** panel, choose **+** > **Describe a workspace…** (or open a workspace's **…** menu and choose **Describe a workspace…**).
3. In the **Describe a workspace** dialog, describe the analysis: what to see, by what and over which period. Or choose one of the samples: **Sales per customer**, **Inventory per location**, **G/L accounts by month** or **Purchases per vendor**.
4. Choose **Generate**. The assistant works for a while: it looks up table and field definitions, designs the datasets, checks them, and then designs the views and pages.
5. Review the result, and then choose **Keep it** or **Discard it**. To change something first, see [Change the result](#change-the-result).

> [!IMPORTANT]
> Name tables and fields, but never type customer names, amounts or other business data. The description, and what you type in **Change the Result**, are sent to the AI provider.

## Start from pictures of a sample

If you have an example of what you want, such as a screenshot of a report, a chart, a table, a data model or a drawing by hand, the AI model can describe it for you. You correct the description, and the workspace is designed from that text.

Pictures are off by default. An administrator turns on **Allow Pictures** on the **ALive AI Setup** page. Until then, the link doesn't show and the **Attach a picture** button isn't available.

1. In the **Describe a workspace** dialog, choose **Attach pictures of a sample** below the text box, or the **Attach a picture** button, and select a PNG or JPG file. Nothing is sent yet.
2. To add another picture, choose **Attach a picture** again. You can attach up to 5, one at a time. When several pictures show the same report, such as its page, its data model and its formulas, attach them together: one explains another.
3. Choose **Describe the attached pictures (`<n>`)**. A menu says which provider the pictures go to. Choose **Send and describe them**, or **Remove them** to send nothing.
4. The description is added below the text you typed. Read it and correct it. What the model wasn't sure about is a question in square brackets: answer it or delete it. Replace the names of tables and fields that are different in Business Central.
5. Choose **Generate**.

> [!IMPORTANT]
> The pictures go to the AI provider as they are, with any customer names, amounts or other business data they show. Blurring a name isn't always enough to hide it: cut it out of the picture. To learn more, see [What ALive AI sends to the AI provider](what-alive-ai-sends.md#pictures-of-a-sample).

- The result isn't a copy of the picture. The assistant builds what the description says with your tables and the views ALive Workspaces has.
- You can't paste a picture, and PDF and Power BI (.pbix) files aren't supported. Attach a screenshot instead.
- Describing the pictures takes one request, whatever their number. It counts toward the monthly caps.
- Pictures aren't available with the **Azure OpenAI** provider, and the model must be able to read images.

## What the result shows

| Field | What it shows |
|---|---|
| **Plan** | What the AI model built and why: the datasets, the tables and FlowFields they read, and what you enter when the workspace runs. After you change the result, it says what changed. |
| **Datasets** | Each dataset with its tables, fields, what is asked at run, fixed filters and period splits, and the views and pages. |
| **Query Advisor Tips** | The Query Advisor tips the workspace still has. The model saw them and kept its design. Review them in the Query Designer. |
| **Change the Result** | Empty. Type here what should be different. To learn more, see [Change the result](#change-the-result). |
| **Sent to the AI Provider** | How many requests the workspace took and their tokens, its changes included. Choose the value to see the exact text of the last request. |

**Keep it** saves the result as a new workspace and opens it in the Workspace Studio. Only administrators can run it until you share it. If you don't want it after all, delete it.

## Change the result

When the result is close to what you need, say what should be different instead of starting again.

1. In **Change the Result**, describe the change, for example "the same, but by month", "add the salesperson" or "without the chart".
2. Choose **Regenerate**.
3. Review the result. **Plan** says what changed, and **Datasets** shows the whole workspace as it is now.

You can change the result as often as you like, and then choose **Keep it** or **Discard it**.

- The assistant continues from the result on screen and is told to change only what you ask. Check the datasets, views and pages before you keep it.
- When **Change the Result** is empty, **Regenerate** designs a new workspace from your description, and the result on screen is lost.
- You can't go back to the result before a change. To be safe, choose **Keep it** first, and then change the saved workspace with [Improve this workspace](improve-or-explain-a-workspace.md).
- If a change doesn't succeed, the result and your text stay, so you can say it in other words.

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

- Up to 20 requests each time you choose **Generate** or **Regenerate**.
- Up to 5 pictures of a sample at a time.
- Up to 5 datasets for a new workspace, up to 5 datasets changed or added per change, and up to 8 data items per query.
- Up to 12 views on up to 6 pages.

## Related information

- [Improve or explain a workspace](improve-or-explain-a-workspace.md)
- [Suggest views](suggest-views.md)
- [Troubleshoot unfinished AI answers](troubleshoot-unfinished-answers.md)
