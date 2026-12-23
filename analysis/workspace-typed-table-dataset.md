---
title: Typed table datasets
description: How to type rows or paste them from Excel into a workspace dataset, such as targets or mappings that aren't in Business Central, with its column types, limits and messages.
---

# Typed table datasets

A typed table dataset holds rows that you type or paste from Excel, such as targets, a budget or a mapping that isn't in Business Central, so a workspace can show them together with your Business Central data.

> [!IMPORTANT]
> Everyone who may run the workspace sees these rows, in every company. Business Central permissions don't filter them. The rows are saved in the workspace, so an exported workspace file contains them too.

## Add a typed table dataset

1. In the **ALive Workspace Studio**, in the **Datasets** panel, choose **Add** > **Typed table dataset** > **Type or paste a table…**.
2. In the **Rows of \<dataset\>** dialog, enter the column names in the header, and then type the rows or paste them from Excel.
3. Check the type under each column name.
4. Choose **OK**, and then save the workspace with Ctrl+S.

To change the rows later, choose the pencil (**Edit the rows…**) on the dataset. If you rename a column, its layout and the formulas that use it keep working.

To compare targets with actuals in one view, stack this dataset and a query with an append dataset. See [Append datasets](workspace-append-dataset.md).

## Paste from Excel

Copy the cells in Excel, and then paste them with Ctrl+V:

- **On a column name**: the first line becomes the column names, and the other lines fill the rows from the first one down.
- **On a cell**: the cells fill the table from there, to the right and down.

The table grows to fit. Pasted cells replace what was there, but rows below them stay. If the new list is shorter than the old one, remove the rows left over.

## Column types

| Type | What it takes |
| --- | --- |
| **Text** | Anything. |
| **Number** | Numbers written the way your Business Central region writes them, such as `1,234.56` or `1.234,56`. A currency symbol is fine. A percentage such as `10%` isn't a number: leave out the percent sign. |
| **Date** | Dates with day, month and year in your region's order, such as `31/12/2026`, or `2026-12-31` in any region. |
| **Boolean** | A checkbox. Click it or press Space to change it. |

A new column takes the type of its cells, until you pick a type yourself:

- It becomes a number, date or Boolean column only when every filled cell fits. Otherwise it's text.
- Codes with a leading zero, such as `0100`, stay text.
- Only TRUE and FALSE make a column Boolean. Yes and No stay text, because NO can also be a code, such as the one for Norway. Pick **Boolean** to turn them into checkboxes.

A Boolean column reads Yes / No, True / False and 1 / 0, in English or in your language. Any other text stays visible in its cell for you to correct. An unticked checkbox is saved as No.

## Add and remove rows and columns

| To | Do this |
| --- | --- |
| Add a row | Choose **Add row**, or press Enter in the last row. |
| Add a column | Choose **+** (**Add column**) at the right end of the header. |
| Remove one row or column | Point to the row or the column header, and choose the **X** at the end of the row or under the column's name. |
| Remove several rows | Click a row number to select the row. Shift+click another number to select the rows up to it. Ctrl+click, or Space on a row number, adds or takes out one row. Then press Delete or choose **Remove rows (\<n\>)**. |
| Empty a cell | Press Delete. |
| Undo or redo | Press Ctrl+Z or Ctrl+Y. This also covers pastes and removed rows and columns, until you close the dialog. |
| See more rows | Choose **Maximize** at the top of the dialog. **Restore** makes it smaller again. |

Rows you left blank, unticked checkboxes included, aren't saved. Neither is a column without a name and values.

## Limits

- Up to 10,000 rows, up to 20 columns, and up to 50,000 cells in total: for example 10,000 rows with 5 columns, or 2,500 rows with 20 columns. An edit or paste that goes over a limit is refused as a whole. Keep a longer list in a Business Central table, and read it with a [query dataset](workspace-query-dataset.md).
- Only workspace administrators can change the rows, in the Studio. Users who run the workspace can't.
- The rows are the same in every company.

## How it runs

- A typed table asks for nothing at run. The run dialog's **Period**, **Companies** and dimension filters don't change its rows. When the workspace opens from a card or list, the dataset is listed under **Not filtered**. To narrow its rows, filter the view. See [Filter views and pages](workspace-filters.md).
- A workspace with a typed table is a custom workspace: running it in an online production environment needs the **ALive Pro** plan. This also applies when you add a typed table to a workspace made from a template.
- ALive AI, if you use it, sees the names and types of the columns, never a row. It can't create or change a typed table.

## Messages in the dialog

| Message | What to do |
| --- | --- |
| **A typed table holds up to 10,000 rows, 20 columns and 50,000 cells in total: nothing was added.** | The row, column or paste goes over a limit, and the table is unchanged. Paste fewer rows or columns, or remove the ones you don't need. |
| **Name at least one column.** | The table is empty. Enter a column name and its rows, or choose **Cancel**. |
| **Column \<n\> has no name.** | The column has values but no name. Enter a name, or remove the column. |
| **Two columns are named "\<name\>".** | Rename one of them. Capitals don't make a difference. |
| **Row \<n\>, \<column\>: "\<value\>" is not a number.** | Write the number the way your region does, without a percent sign or a unit, or change the column's type to **Text**. |
| **Row \<n\>, \<column\>: "\<value\>" is not a date.** | Enter the day, month and year in numbers, in your region's order or as `2026-12-31`, or change the column's type to **Text**. |
| **Row \<n\>, \<column\>: "\<value\>" is not Yes or No.** | Enter Yes or No, or change the column's type to **Text**. |
| **\<n\> cells to correct.** | Follows the first message when there is more to correct. The cells are marked in the table. |
| **Discard changes?** **The unsaved changes will be lost.** | You're closing the dialog without **OK**. Choose **Discard** to lose the changes, or **Cancel** to go on editing. |

## Messages when the workspace runs

| Message | What to do |
| --- | --- |
| **The dataset "\<name\>" has no data source yet: design a query, write the code, type a table or pick a report or a financial report first.** | The typed table is empty. An administrator chooses the pencil on the dataset in the Studio and enters its columns and rows. |
| **The typed table has no columns yet.** | As above. |
| **Column \<n\> of the typed table needs a name, a key of its own and one of the types text, number, date or boolean.** | The workspace was probably imported from a file that was changed by hand. In the Studio, open the rows with the pencil, name the column and pick its type. If the message stays, remove the column and add it again. |
| **Row \<n\> of the typed table does not match its columns.** | Same cause. Open the rows with the pencil, check that row, choose **OK** and save the workspace. |
| **Row \<n\> of the typed table has a value that does not fit the type of the column "\<column\>".** | Same cause. Open the rows with the pencil, correct the cell or change the column's type, choose **OK** and save the workspace. |
| **Cannot run: a column references a missing source column - \<column\>. Delete it or pick another source column.** | You removed a column that the layout still shows. Delete the layout column marked **(missing)**, or pick another **Source column**. |
| **This is a custom workspace, and running it needs the ALive Pro plan. The workspaces made from a template run without it.** | See [Troubleshoot opening and saving workspaces](workspace-troubleshooting-access.md). |

## Related information

- [Add and manage datasets](workspace-datasets.md)
- [Append datasets](workspace-append-dataset.md)
- [Troubleshoot running workspaces](workspace-troubleshooting-run.md)
