---
title: Drill down to source rows and Business Central pages
description: How to see the rows behind a total in the Details pane, how cells open Business Central pages or another workspace, and how designers set what a column opens.
---

# Drill down to source rows and Business Central pages

From any total in a workspace you can see the rows it adds up, and from a cell you can open the Business Central record behind it.

## See the source rows

The **Details pane** shows the dataset rows behind a number. Open it in any of these ways:

| Where | How |
| --- | --- |
| Pivot value cell | Double-click it, choose the small icon that appears when you point at it, or right-click and choose **Show source rows**. |
| Grouped list | Double-click a group row, or right-click it and choose **Show source rows**. |
| Chart | Double-click or right-click a bar, slice or point. |
| KPI tile | Double-click the tile, or right-click it. |

When a chart mark or KPI tile has more to offer, such as **Drill through** or another workspace, a right-click opens a menu instead. Choose **Show source rows** there.

The pane opens below the page and names the view and the cell it came from, with a summary such as the total and the row count. It has its own **Export** to Excel or CSV. Choose **Dock on the right** or **Dock at the bottom** to move it, **Maximize** to give it the whole page, and close it when you're done. A new run of the dataset closes it.

## Open Business Central pages from a cell

In a list, a cell that opens a page is shown as a link. Select it to open the page, filtered to the data behind the cell. Pages open with your own permissions. In a pivot, right-click a row or column header and choose **Open** followed by the member name; in a grouped list, right-click a group row for the same action.

What a cell opens depends on its column:

| Opens | When |
| --- | --- |
| **Its record** | Automatic for a query column that is part of its table's primary key, such as a customer number. |
| **The related record** | Automatic for a query column related to another table. |
| **The entries behind the amount** | Automatic for an amount of a financial report dataset: Business Central's own drilldown. |
| **A page…** | A page the designer chose, with filters built from the row. Works for any dataset. |
| **Nothing** | The designer turned the drilldown off. |

FlowFields, totals, generated date columns, scripts, reports and typed tables have no automatic drilldown. A multi-company query or financial report has no drilldown, because the rows span companies.

To open another page of the workspace filtered to a cell instead, use **Drill through**. See [Drill through to another page](workspace-views-and-pages.md#drill-through-to-another-page).

## Open another workspace from a cell

When a cell belongs to a record such as a customer or an item, you can open another workspace filtered to that record.

1. Right-click the cell. On a phone, touch and hold it.
2. Choose **Open … in another workspace**, for example **Open Customer 10000 in another workspace**. If the rows behind the cell belong to several records, choose **Open in another workspace** and pick the record.

If one other workspace opens from that kind of record, it opens at once. If several do, the **ALive Workspaces** list opens so that you can choose one.

You can do this from the cells of a list, group rows, pivot members and values, chart marks, KPI tiles and the rows of the Details pane. The other workspace takes only the record: not the period, and not the filters of the workspace you came from.

The choice isn't shown when:

- No other workspace that you can run opens from that kind of record. See [Open a workspace from a card or list](workspace-open-in-context.md).
- The dataset is a script, a report, a financial report, a typed table or an Append dataset.
- The column can hold different kinds of records, such as Source No., which is a customer or a vendor.
- The query runs for several companies.
- The view is a Sheet view.

## Set what a column opens (designers)

1. In the **ALive Workspace Studio**, select the layout column.
2. In the **Column properties** panel, under **Drill-down**, set **Opens**.
3. To open a page of your choice, choose **A page…**. In the dialog:
   - In **Page**, type to search for the page, such as **Posted Sales Invoice**. **Table** shows the page's own table.
   - Under **Filters**, choose **Add filter**, then pick a field and its value. Pick a dataset column from the suggestions, such as <code>&#123;&#123;data.&lt;column&gt;&#125;&#125;</code>, or a filter the dataset ran with, such as <code>&#123;&#123;filters.&lt;key&gt;&#125;&#125;</code>. Wrap a column in <code>&#123;&#123;filterText(data.&lt;column&gt;)&#125;&#125;</code> if its values may contain Business Central filter characters such as `&`, `|`, `..`, or `*`. Business Central filter syntax around them works too.
   - Under each value, the dialog shows what it becomes on a sample row.
4. Choose **OK**.

**Edit…** reopens the dialog later. The **Drill-down** column of the layout table shows what each column opens.

## Related information

- [List and pivot views](workspace-list-and-pivot.md)
- [Open a workspace from a card or list](workspace-open-in-context.md)
- [Design the layout columns of a dataset](workspace-layout-columns.md)
