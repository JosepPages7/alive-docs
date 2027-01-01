---
title: What ALive AI sends to the AI provider
description: What a request from ALive AI contains, what it never contains, how values in existing workspaces and scripts are hidden, when pictures are sent, and where data is stored.
---

# What ALive AI sends to the AI provider

ALive AI sends the AI provider definitions of your data and the text you type. It never adds a record value to a request. Only a [picture you attach](#pictures-of-a-sample) can show your data, and pictures are off until an administrator allows them.

## What a request can contain

- Definitions of tables and fields: names, captions, types, keys, relations and FlowField formulas.
- Report names and the columns their definition declares (the report doesn't run), and the names and descriptions of your financial reports.
- The workspaces and scripts the assistant designs, or that you ask it to improve, fix or explain.
- For **Suggest views**, the column list of one dataset (without calculated column formulas; for script datasets and Append datasets over scripts, columns whose names or titles were computed dynamically are sent only by column ID).
- For **Ask a question**, the same column list of every dataset that has run, your question with the names it found in the data hidden, and which columns hold them. To learn more, see [Names in a question](#names-in-a-question).
- What compiling a script reports.
- ALive AI's own instructions. Administrators can read them with **AI Instructions** on the **ALive AI Setup** page.
- The text you type, and the model's earlier answers in the same conversation.
- The pictures you attach in **Describe a workspace**, only while **Allow Pictures** is on. To learn more, see [Pictures of a sample](#pictures-of-a-sample).

## What a request never contains

- A record value read from your database: no field value, no row that a query, report or script returns, and no row of a typed table.
- Your user name or the company name. ALive AI doesn't add them.
- The provider key. It travels only in an HTTP header and is never part of the text sent.

Each dialog tells you not to type business data. If you type a customer name or an amount, that text is sent. Only **Ask a question** looks for names in what you type.

## Values in existing workspaces and scripts are hidden

A workspace or script can hold values someone typed in, such as a customer number in a filter. When you ask to improve or explain a workspace, to change a result with **Change the Result**, or to fix or explain a script, ALive AI replaces each such value with a placeholder (`«v1»`, `«v2»`, …) before it sends the request, and puts the values back in the answer inside Business Central.

- Hidden: filter values, the texts and numbers in a script, the values in a calculated column's formula, and dimension codes.
- Not hidden: date formulas such as `<-CY>..<CY>`, date words such as `WORKDATE`, option and Boolean values, whole numbers from 0 to 100 in scripts and formulas, and the names you gave things (workspace title, dataset, view and page names, column titles).
- Never sent: the rows of a [typed table dataset](../analysis/workspace-typed-table-dataset.md) (only the names and types of its columns), report and financial report options (only whether they are set), page filters, drill-downs, view widths and formats, **Sheet** view workbooks (cells and formulas), **Text** view contents, workspace translations, and query diagram geometry.

For a script, you can choose **Send as written** in the **Values** option of the dialog. The default is **Hide values**. To learn more, see [Write, fix or explain a script](script-assistant.md).

## Names in a question

When you [ask a question](ask-a-question.md) in the viewer, each name that the loaded rows hold is replaced with a placeholder (`«v1»`) in your browser, before the question is sent. The provider learns which columns hold the name, never the name, and the viewer puts it back in the filter of the answer.

What the loaded rows don't hold is sent as you type it, such as a misspelled name. So are everyday words and the words of column and dataset titles.

## Pictures of a sample

Users can attach pictures of a sample, such as a screenshot of a report, when they [describe a workspace](describe-a-workspace.md#start-from-pictures-of-a-sample). This is the one thing ALive AI can't check or hide values in, so it's off by default.

- Pictures are sent only while an administrator has **Allow Pictures** turned on, on the **ALive AI Setup** page. ALive AI checks it before every request with pictures.
- A picture goes to the provider as it is, with any customer names, amounts or other business data it shows. The dialog says so each time before it sends pictures, and offers to remove them instead.
- Business Central doesn't keep the pictures. The request log and **Sent to the AI Provider** show only a marker with the size in place of each picture.
- The description the model writes is text like any other: it's in the request log, and it's sent again when you choose **Generate**. The model is told to leave names and amounts out. Check it, and delete any it copied.
- What a camera stores in the file, such as the place and the time, is left out.
- The **Azure OpenAI** provider takes no pictures.

## Run errors go only when you agree

When the last run of a script failed, its error message can quote a value. When you ask the assistant to fix that script, ALive AI shows the error and asks whether to send it. The default answer is no.

## Names of tables, fields and reports

The names and definitions of tables, fields and reports are sent, custom ones included:

- For a new design, those of the tables on the **Tables for New Designs** list. To learn more, see [Set up ALive AI](set-up-alive-ai.md#tables-for-new-designs).
- For a workspace or script you ask the assistant to improve, explain or fix, those it already uses, in the list or not.

## Where data goes and is stored

- Requests go over HTTPS only to the provider your administrator chose, under your organization's agreement with it. They may be processed outside your environment's geography.
- The setup and the request log stay in your Business Central environment, and provider keys in its isolated storage. ALive AI sends no data and no telemetry to its publisher.
- To see what was sent, choose the value of **Sent to the AI Provider** in an assistant dialog, or **What was sent** under a question. Administrators see every request on the **ALive AI Requests** page. To learn more, see [Usage caps and the request log](caps-and-request-log.md).

## Related information

- [The provider notice](provider-notice.md)
- [ALive AI overview](alive-ai-overview.md)
