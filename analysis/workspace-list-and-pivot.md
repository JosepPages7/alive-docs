---
title: List and pivot views
description: How to group, sort, total, highlight and format a list view, how to build a pivot with rows, columns, values, calculations, last year comparisons and Top N, how to show the months without data, and how to count distinct values and group by week or number range in the workspace viewer.
---

# List and pivot views

A list view shows a dataset's rows as a table you can group and total, and a pivot view summarizes them by rows and columns, like a pivot table in Excel.

Choose **List** or **Pivot** at the top of the **View** panel on the right edge of the viewer.

## List views

In the **View** panel:

- **Group by**: add columns to group the rows. Groups start collapsed; select a group row to expand it. Each group row shows the totals of its rows.
- **Columns**: choose which columns the view shows. **Select all** shows them all; **Reset** goes back to the layout as designed.

Point at a column header and choose its arrow, or right-click the header, for the column menu:

| Item | What it does |
| --- | --- |
| **Sort Ascending** / **Sort Descending** | Sorts by the column. In a grouped list, the groups are sorted by their totals too. |
| **Filter…** | Opens the column's filter. See [Filter views and pages](workspace-filters.md). |
| **Filter the page by** *column*… | Adds a page filter on the column. |
| **Pin Column** | Keeps the column at the left or right edge while you scroll. |
| **Value Aggregation** | How the column totals. Any column: **Count**, **Distinct count** (see [Distinct count](#distinct-count)) or **None**. Number columns also: **Sum**, **Average**, **Min**, **Max** and **Last period** (a balance in a dataset split by period: the total is its last period). |
| **Show As** | Number columns: draws the cells as a **Data Bar**, a **Color Scale** or **Icons by rule**. See [Icons by rule](#icons-by-rule). |
| **Highlight…** | Colors the cells or rows that meet a condition. See [Highlight rules](#highlight-rules). |
| **Autosize This Column** / **Autosize All Columns** | Fits the column widths to their content. |
| **Group by** / **Ungroup by** *column* | Groups or ungroups by the column. |
| **Group into ranges…** | Number columns: groups the list by ranges of the number. See [Group by number ranges](#group-by-number-ranges). |
| **Choose Columns** | Opens the **Columns** list of the **View** panel. |
| **Reset Columns** | Resets order, visibility, widths, pins and aggregations. |

Drag a column header to move the column, and drag its edge to resize it.

## Pivot views

Add fields to the wells of the **View** panel with each well's **Add**:

| Well | What it does |
| --- | --- |
| **Rows** | The members down the side, for example customers. Several fields nest. |
| **Columns** | The members across the top, for example years. |
| **Values** | The numbers to summarize, each with its aggregation, such as **Sum** or **Count**. |
| **Trend by** | Adds a small trend line next to each value across one field, such as the months. |

Under each value, **Show value as** turns it into a share or a change: **% of grand total**, **% of column total**, **% of row total**, **% of parent row total**, **% of parent column total**, **Difference from previous**, **% difference from previous**, **Difference from last year**, **% difference from last year**, **Running total**, **% running total** or **Rank (largest = 1)**. For some of them, a **Base** field chooses the field the calculation runs along. You can add the same column twice, for example the amount and its share.

A running total adds up in the order shown, so it follows the sort. **% running total** shows the share reached so far and ends at 100 %.

The limit button on a Rows or Columns field keeps only the **Top** or **Bottom** members, ranked by a value. **Group the rest as Others** keeps the remaining rows in an **Others** member, so the totals stay complete.

Click a header's sort icon to sort by it, and drag headers to reorder members or values.

The chart button next to a value sets how its cells are drawn, as in a list: **Data Bar**, **Color Scale** or **Icons by rule**. In a pivot, totals stay plain unless **Color the totals** is on.

### Compare with last year

**Difference from last year** and **% difference from last year** compare each number with the same period one year earlier. They work in pivots and charts, and need two things:

- **A date in the view**: a date field, one of its parts such as Year and Month, or a date filter such as **This year**.
- **Last year's rows in the dataset**: run the workspace for a period that includes them.

A period that isn't over yet, such as the current month, is compared with the same days of last year. If the dataset has only one row per month, the whole month is compared. If the view uses the Week or Weekday part of a date, each day is compared with the same weekday of the same week a year earlier.

The result is blank when last year wasn't loaded, and when a number covers both years, such as a month shown without its year.

### Show periods without data

A pivot or a chart shows only the periods that have rows, so a month without sales is missing. To see it, turn on **Show periods without data** in the **View** panel. It is off until you turn it on, and it works for days, weeks, months, quarters and years.

- **In a pivot**: under **Rows** or **Columns**. The added periods are blank, and no total or average changes.
- **In a chart**: under **Category**. See [Periods without data in a chart](workspace-charts-kpis-slicers.md#periods-without-data-in-a-chart).

The option is there when everything in the well comes from one date: the date itself or its parts, such as Year and Month. It isn't there when the well also has another field, such as the customer, or for a calculated column.

Which periods you see:

- When the run filters that date with one range, such as 1 January to 31 December, the periods go from the start to the end of the range, but not past today (the Business Central work date), unless there is later data.
- In any other case, and always in a script dataset, they go from the first to the last date with data.
- A filter on the date, such as **This year**, leaves only its periods. Other filters, such as one on a customer, don't remove any.

| What you see | Why |
| --- | --- |
| The option is greyed out | The field has a **Top** or **Bottom** limit. Choose **All members** in its menu to use the option. |
| **More than 400 periods: only the ones with data are shown.** | Use a longer period, such as the month instead of the day, or run the workspace for fewer dates. |

## Icons by rule

**Icons by rule** marks each number with an arrow and a color: an up arrow in green from the **High from** value, a down arrow in red below the **Low below** value, and an orange dot between them. Without values, the sign decides: positive values go up, negative values go down, and zero is the dot. **Lower is better** swaps the colors for costs or overdue days (high values read red, low values read green); the arrows keep pointing the same way.

To set the values, choose **Show As** > **Rule…** after you choose **Icons by rule**. For a percentage, such as **% of grand total**, type the values in percent: 10 means 10 %.

Export gives the numbers to Excel, not the icons.

## Highlight rules

A highlight rule colors the cells that meet a condition, or their whole rows, for example overdue documents in red. Highlight rules work in list views only.

1. Choose the arrow of a column header, then **Highlight…**. Or, in the **View** panel, choose **Add** under **Highlight** and pick a column.
2. Pick an operator and enter a value. The operators are those of a filter, for numbers, texts, dates and options. For a due date, **Before today** and **Next 7 days** are useful. See [Filter views and pages](workspace-filters.md#add-a-filter).
3. Choose a color: **Red**, **Yellow**, **Green**, **Blue** or **Grey**.
4. To color the row instead of the cell, turn on **Whole row**.

When several rules match, a rule on the cell wins over a rule on the whole row. Otherwise, the first rule in the list wins; use **Move up** to change the order. A rule has one condition. For two, such as overdue and still open, add a [calculated column](workspace-calculated-columns.md) that tests both and set the rule on it.

Group rows and the grand total aren't colored. Export to Excel keeps the colors.

## Distinct count

**Distinct count** shows how many different values a column has, while **Count** shows the number of rows. Use it to see, for example, how many customers bought each item. Blank values aren't counted.

- **In a list**: choose **Value Aggregation** > **Distinct count** in the column menu. Any column can have it.
- **In a pivot, a chart or KPI tiles**: under **Values**, choose **Add** > **Distinct count of** and pick the column. For a number column, add the column and change its aggregation to **Distinct count**.

The parts can add up to more than the total. A customer who bought two items counts once for each item, and once in the total.

## Group by week or weekday

A date column can bring extra columns for its parts: Year, Quarter, Month, Year-Month, Week and Weekday, named after the date, such as **Posting Date (Week)**. Use them like any other field: to group a list, as pivot rows or columns, or as a chart category.

- **Week** reads like 2026-W05. Weeks run from Monday to Sunday and follow the ISO numbering, so 29 December 2025 belongs to 2026-W01.
- **Weekday** shows the name of the day, with Monday first.

If you don't find them, the designer turned off **Add Year / Quarter / Month columns** for that date. See [Design the layout columns of a dataset](workspace-layout-columns.md).

## Group by number ranges

Group a list by the size of a number, for example orders of 0 – 100, 100 – 500 and more:

1. Choose the arrow of a number column, then **Group into ranges…**.
2. In the **Group into ranges** dialog, keep the proposed limits or type your own in **Limits, separated by semicolons**. The dialog shows the ranges they make. Each limit belongs to the range it starts: with the limits 0; 100; 500, the number 100 falls in 100 – 500.
3. Choose **Add**.

The ranges are a calculated column, so you can also use them in your pivots and charts. The item isn't shown when the dataset doesn't let users add calculated columns. See [Group a number into ranges](workspace-calculated-columns.md#group-a-number-into-ranges).

## Totals of the selected cells

Select two or more cells with a value in a list or a pivot to see their **Sum**, **Average** and **Count** at the bottom right of the view. Texts and dates show only the **Count**. Blank cells aren't counted. If your selection includes a total and the cells it adds up, the total isn't added again.

## Table and pivot options

Under **Table options**:

| Option | What it does |
| --- | --- |
| **Grand total** | Shows the grand total row at the **Bottom**, at the **Top**, or not at all. |
| **Fit the columns to the width** | Stretches the columns to fill the pane. Resizing a column turns it off. |

Under **Pivot options** (pivot views):

| Option | What it does |
| --- | --- |
| **Tree rows (expand / collapse)** | Shows nested row fields as an expandable tree. |
| **Color the totals** | Data bars and color scales also color subtotals (leaving the grand total plain). |

## Related information

- [Chart, KPI and slicer views](workspace-charts-kpis-slicers.md)
- [Drill down to source rows and Business Central pages](workspace-drilldown.md)
- [Add calculated columns](workspace-calculated-columns.md)
- [Find a value in a list or pivot](workspace-viewer.md#find-a-value-in-a-list-or-pivot)
