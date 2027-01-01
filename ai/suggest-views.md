---
title: Suggest views
description: How administrators and authorized workspace users get list, pivot, chart, KPI and slicer views of a dataset proposed by ALive AI in the workspace viewer.
---

# Suggest views

**Suggest views** proposes lists, pivot tables, charts, KPI tiles, and slicers, arranged in panes, for one dataset of a workspace, from the dataset's columns, never from its rows.

## Before you start

- You have **ALV AI User** (or **ALV AI Admin**) AND either:
  - **ALive Workspaces Admin** (`ALV Workspace Admin`), or
  - **ALive Workspaces User** (with access to the workspace) plus **ALive Workspaces Suggest Views** (`ALV WS Suggest Views`).
- The dataset has run and shows in a view: the assistant needs its columns.
- **Suggest views…** is available whenever you run a workspace you're allowed to open (from the **ALive Workspaces** page, from a card or list, or from the Studio).

## Suggest views of a dataset

1. In the workspace viewer, open the **Views** menu and choose **Suggest views…**.
2. If the workspace has several datasets, choose the dataset.
3. In the **Suggest views of** dialog, optionally say what the users of this dataset want to see: trends, rankings, shares. Or choose a sample: **Over time** or **Rankings**.
4. Choose **Generate**.
5. Review the result, and then choose **Keep them**, **Regenerate** or **Discard them**.

| Field | What it shows |
|---|---|
| **What the Views Show** | What the suggested views show, as the AI model describes them. |
| **Views** | The suggested views and the calculated columns they add. |
| **Sent to the AI Provider** | How many requests the answer took and their tokens. Choose the value to see the exact text of the last request. |

> [!IMPORTANT]
> Never type customer names, amounts or other business data in the dialog. Your text is sent to the AI provider with the column names of the dataset.

## What happens when you keep them

- The views open on a new page of the viewer, **Suggested views** (numbered when that name is taken), laid out in panes (or as tabs in one pane when no layout is proposed).
- The calculated columns the views use are added as your own columns of the dataset.
- The views stay your own personal views. Only a workspace administrator who ran the workspace from the **ALive Workspace Studio** can publish them for everyone with **Save as default views for all users…** in the **Views** menu.

## What is sent

Only the dataset's column metadata: the column titles, data types, field names, whether a column is a FlowField, the date parts (year, quarter, month, year-month), the titles of calculated columns without their formulas, and the names and kinds of the dataset's views. For script datasets (and Append datasets over scripts), columns whose names or titles were computed dynamically at run time are sent only by column ID. No row, no value, no formula and no filter is sent.

## Limits

- Suggest views proposes list, pivot, chart, KPI, and slicer (page-scoped) views arranged in panes. Sheet views, Text views, cross-page slicers, and conditional formats aren't part of it. To have the assistant design those, use [Improve or explain a workspace](improve-or-explain-a-workspace.md).
- Up to 6 views per suggestion, and up to 10 requests per **Generate**.
- One dataset at a time.

## Related information

- [Ask a question](ask-a-question.md)
- [Describe a workspace](describe-a-workspace.md)
- [Troubleshoot the assistant](troubleshoot-assistant.md)
