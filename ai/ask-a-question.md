---
title: Ask a question
description: How to ask ALive AI a question about the data of a workspace in the viewer, how the answer opens as a filtered view, which names are hidden before anything is sent, and the limits.
---

# Ask a question

**Ask a question** answers a question about the data of a workspace, such as "top 10 customers by sales this year", with one view that has its filters set. The AI model chooses the view and the filters from your words and the column names. ALive Analysis calculates the figures in the viewer: the model never sees them.

## Before you start

- You have **ALV AI User** (or **ALV AI Admin**) AND either:
  - **ALive Workspaces Admin** (`ALV Workspace Admin`), or
  - **ALive Workspaces User** (with access to the workspace) plus **ALive Workspaces Suggest Views** (`ALV WS Suggest Views`).
- The workspace has finished loading. A question can use every dataset that has run.

## Ask

1. In the workspace viewer, open the **Views** menu and choose **Ask a question…**. A box opens above the views.
2. Type your question, in your own language, and press Enter or choose **Ask**.
3. Read the line under the box, and check that the question was read as you meant it.

The answer opens at once as a view on a page named **Answers**. The next answers open on the same page. To close the box, choose the **X** or press Esc.

Questions that work well name a figure, how to break it down, and the period:

- Top 10 customers by sales this year
- Sales per month this year compared with last year
- How much did we sell in March 2026?
- Unpaid invoices of Trey Research, oldest first

## Check the answer

An AI model can misread a question. The line under the box shows:

| What you see | What it means |
|---|---|
| A sentence | How the question was read: the figure, how it's broken down, and what was assumed. If the data can't answer, it says what is missing and no view opens. |
| The filters | Every filter the view opened with. Change them in the **Filters** panel like those of any other view. |
| **Not found in the loaded data: …** | A name or text you typed is in no loaded row. Check how it's written. |
| **No loaded row matches. Another period may need to be loaded: Run options… in the Views menu.** | The filters leave nothing. The workspace may have loaded another period. |
| **What was sent** | Opens your question as it was sent, the names that were hidden, and the exact text of the last request. |
| **Remove this view** | Deletes the view and returns to the page where you asked. |

The view is your own, like any view you add, and it stays until you remove it. Only a workspace administrator who ran the workspace from the **ALive Workspace Studio** can publish it for everyone with **Save as default views for all users…** in the **Views** menu.

## Names are hidden

A question often names a customer, a vendor or an item. Before the question is sent, the viewer looks up its words in the loaded rows and replaces each name it finds with a placeholder:

| You type | The AI provider gets |
|---|---|
| how much did trey research sell us this year | how much did `«v1»` sell us this year |

The model is told which columns hold the hidden name, never the name. The viewer puts the name back in the filter of the answer.

> [!IMPORTANT]
> Anything that isn't found in the loaded rows is sent as you type it: a misspelled name, a customer that isn't in the data, or a comment of your own. Everyday words, such as "sales", "us" or "May", and the words of column and dataset titles are also sent as typed, even when a row holds them.

A number is hidden only when it is a whole value of a text column, such as customer number 10000. Numbers up to 999 and years are sent as typed.

## What is sent

- Your question, with the names hidden, and today's work date.
- For each dataset that has run, its name and the same column metadata as [Suggest views](suggest-views.md#what-is-sent).
- For each hidden name, which columns hold it.

No row, no formula and no hidden name is sent.

## Limits

- Each question stands alone. To refine an answer, ask the whole question again ("top 10 customers by sales this year, in Spain").
- An answer is one view of one dataset: a list, a pivot, a chart or a KPI.
- It only uses the rows that are loaded. It doesn't run a dataset or load another period.
- A condition on a total, such as "customers with sales over 1000", is shown sorted instead of filtered.
- Calculated columns that an answer adds stay in the dataset as your own columns when you remove the view.
- A question takes up to 10 requests, which count toward the [monthly caps](caps-and-request-log.md). Closing the box while you wait doesn't take them back.
- With hundreds of thousands of rows, looking up the names can take a few seconds.

## Related information

- [Suggest views](suggest-views.md)
- [What ALive AI sends to the AI provider](what-alive-ai-sends.md)
- [Troubleshoot the assistant](troubleshoot-assistant.md)
