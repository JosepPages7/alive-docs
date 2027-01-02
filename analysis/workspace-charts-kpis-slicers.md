---
title: Chart, KPI and slicer views
description: How to build charts (Graphics mode) including timelines and Pareto charts, choose the chart colors, show the months without data, drill down a chart level by level, compare KPI tiles with last year, and set up slicers with date ranges or a dropdown in the workspace viewer.
---

# Chart, KPI and slicer views

Graphics views draw a dataset as a chart, KPI views show headline numbers as tiles, and slicer views let users filter the other views of a page by picking values.

Choose **Graphics**, **KPI** or **Slicer** at the top of the **View** panel on the right edge of the viewer.

## Graphics (charts)

Pick a chart type, then add fields to the wells:

| Well | What it does |
| --- | --- |
| **Category** | The bars, points or slices, for example months or customers. |
| **Series** | Splits each category into series, for example one per year. |
| **Values** | The numbers to draw, each with its aggregation. Without a value, the chart counts rows. |
| **Split by** | Bar, line, area and pie charts: one small chart per member of this field. |
| **Start**, **End** | Timeline only: the date columns where the bars begin and end. |

| Chart type | Notes |
| --- | --- |
| **Bar**, **Line**, **Area** | The general charts. **Stacked**, **100 %** (for stacked Bar and Area), and **Horizontal** are chart options. |
| **Pie** | Uses the first category and the first value. **Donut** and **Center total** (for Donut) are chart options. |
| **Scatter** | Needs two values (X and Y); a third sets the point size. |
| **Waterfall** | A bridge of the first value along the categories. Over a financial report, its total lines show as subtotal bars. |
| **Bar + line** | Each value drawn as bars or as a line, set on the value. Needs two values. |
| **Heatmap** | Needs a **Category** field (down) and a **Series** field (across); the first value sets the color. |
| **Treemap** | One nesting level per **Category** field, sized by the first value; positive values only. |
| **Funnel** | The stages of the first **Category** field; positive values only. |
| **Timeline** | One horizontal bar per **Category** member, from its **Start** date to its **End** date. See [Timeline charts](#timeline-charts). |

**Chart options** depend on the type and include **Drill down level by level**, **Legend**, **Value labels**, **Sort**, **Colors**, **Average line**, **Target**, **Max / min**, **Trend line**, **Zoom slider**, **Independent scales** and **Big numbers**. **Show value as** and the Top / Bottom limit work as in a pivot. See [List and pivot views](workspace-list-and-pivot.md).

### Chart colors

The charts of a workspace share one set of colors, and any chart can have its own.

| Colors | What you get |
| --- | --- |
| **Default** | A mix of different colors that starts with teal. |
| **Warm** | Oranges, reds and golds. |
| **Cool** | Blues, greens and violets. |
| **Muted** | Softer, greyer colors. |
| **Shades of one color** | One color from light to dark. Use it for series with an order, such as years: the last one stands out most. |
| **Color-blind safe** | Colors chosen for people with color blindness. |

To set the colors of the whole workspace, a workspace administrator does this in the Studio:

1. Open the workspace menu (**…**) and choose **Settings…**.
2. Under **Chart colors**, choose a set, and then choose **OK**.

Users see the new colors the next time they open the workspace.

To give one chart its own colors, select the chart in the viewer and change **Colors** under **Chart options** in the **View** panel. That chart keeps its colors even if the workspace's colors change later. To make it follow the workspace again, choose **Workspace colors**.

If a chart doesn't change with the workspace:

- It has colors of its own. Some charts in the [starter templates](workspace-templates.md) are set to **Color-blind safe**.
- It is a waterfall or a heatmap. Their colors have a meaning, so they have no **Colors** option.

Tables, KPI tiles and the rest of the page don't use the chart colors. When a chart has more series than the set has colors, the colors repeat: after ten series in **Default**, and after eight in **Warm**, **Cool**, **Muted** and **Color-blind safe**.

### Timeline charts

A timeline shows when things start and end, for example projects, or orders from their order date to their shipment date.

1. Choose **Timeline** as the chart type.
2. Under **Category**, add the field that gets a bar per member, such as the project.
3. Under **Start**, add a date column. Under **End**, add the date column where the bars finish.

Each bar runs from the earliest **Start** to the latest **End** of its rows:

- A bar is still open while one of its rows has a **Start** but no **End**. It then runs to today, or to a later date among its rows.
- Without an **End** field, a bar ends at its last **Start** date.
- A **Series** field gives each of its members a bar with its own color. Bars that overlap in time are drawn on separate lines.
- A member without a **Start** isn't drawn; a note on the chart names it.

The **Today** line marks the Business Central work date. **Values** are optional and show when you point at a bar. In **Chart options**, **Value labels** writes how long each bar lasts, and **Sort** orders the bars by category or by start date.

### Pareto charts

A Pareto chart shows which few members make up most of a total, for example the items that bring in 80 % of the sales.

1. Choose **Bar + line** as the chart type and add the field, such as the item, under **Category**.
2. Under **Values**, add the amount. Then add the same column again and set its **Show value as** to **% running total**. The last value is drawn as the line.
3. In **Chart options**, set **Sort** to **Value, largest first**.

The bars show each member's amount, and the line shows the share reached so far, up to 100 %.

### Periods without data in a chart

A chart leaves out a month without rows, so a line goes straight from January to March. To show every month, turn on **Show periods without data** under **Category** in the **View** panel. It is available in bar, line, area, **Bar + line**, waterfall and heatmap charts; a heatmap also has it under **Series**.

- A sum or a count is 0 in the added periods. Bars leave the place empty, and lines go down to 0.
- An average, a percentage or a balance has no value there, so the line has a gap.
- The **Average line** counts the added periods too, so it can change when you turn the option on.
- Clicking an added period doesn't filter the page.

Which periods are added, and when the option is available, is the same as in a pivot. See [Show periods without data](workspace-list-and-pivot.md#show-periods-without-data).

### Drill down level by level

With two or more **Category** fields, a bar, line, area, pie, funnel or Bar + line chart can show one field at a time: turn on **Drill down level by level** in **Chart options**. The chart starts with the first field, for example the years. Click a bar to drill into it and see the next field for that member only, for example the months of that year. The trail above the chart, such as **All › 2025**, goes back up. At the last field, a click filters the page as usual.

## KPI tiles

| Setting | What it does |
| --- | --- |
| **Tiles by** | One tile per member, for example per country. Empty means one tile per value over all rows. |
| **Compare by** | Usually a period field. Each tile shows the last member's value and its change. |
| **Compare with** | What the change is measured against: **Previous member**, such as the month before, or **Last year**, the same days a year earlier. |
| **Values** | The measures, each with its aggregation. |
| **Target** | Per value: **No target**, another column aggregated like the value, or **Fixed value…**. The tile shows progress toward it. |
| **Lower is better** | Per value: for costs or overdue amounts, a fall shows as good news. |
| **KPI options** | **Sparkline** (a small trend over the Compare by members) and **Big numbers**. |

**Last year** needs last year's rows in the dataset, so run the workspace for a period that includes them. When a filter sets the period, such as **This year**, you don't need a **Compare by** field. The rules are those of [Compare with last year](workspace-list-and-pivot.md#compare-with-last-year) in a pivot.

More than 500 tiles shows **Too many tiles** instead; pick a coarser **Tiles by** field.

## Slicers

Add one field to the slicer's **Field** well. The slicer lists the field's values with their row counts; tick values to filter the other views on the page, or choose **Clear** to show everything. A date field shows period choices such as **This year** instead of single days. For a period of your own, set the **From** and **To** dates below them. Both days are included, and if you leave one empty, that side stays open.

Under **Slicer options**:

| Option | What it does |
| --- | --- |
| **Filter every page** | Applies the selection to every page. |
| **Dropdown** | Shows the slicer as one button with the current selection. Choose it to open the list or the dates. Use it when the page has little room. |

## Click to filter the page

Clicking a chart mark, a pivot cell or a KPI tile (with a **Tiles by** field) filters the other views of the page to that member, across datasets that share the field. Click the same mark again, or an empty area, to clear it. The filtered views show a chip in their pane header; choose its **✕** to remove the filter. These click filters are temporary and aren't saved. See [Filter views and pages](workspace-filters.md).

To see the rows behind a chart mark or tile, double-click it. See [Drill down to source rows and Business Central pages](workspace-drilldown.md).

When the workspace has another page, right-clicking a chart mark, a pivot cell or a KPI tile also offers **Drill through**. See [Drill through to another page](workspace-views-and-pages.md#drill-through-to-another-page).

## Related information

- [Use the workspace viewer](workspace-viewer.md)
- [Arrange views in panes and pages](workspace-views-and-pages.md)
