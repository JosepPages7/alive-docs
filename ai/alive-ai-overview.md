---
title: ALive AI overview
description: What ALive AI is, what it does for workspace administrators, what it needs, and what it is not for.
---

# ALive AI overview

ALive AI is an add-on for ALive Analysis in Business Central that helps administrators design ALive Workspaces and scripts with an AI model, and lets authorized users get suggested views and ask questions about a workspace. It never reads your business data.

ALive AI is a separate, optional extension installed alongside [ALive Analysis](../analysis/). Without ALive AI, ALive Analysis works as usual and makes no outbound AI calls.

## What ALive AI does

ALive AI adds an assistant to the ALive Workspace Studio. You describe what you need in your own words, and an AI model proposes the design. The model is told how your tables are defined (names, fields, relations, FlowField formulas), never what they contain. It can't read, count or sample a record, and it can't run a query, a report or a script. If an administrator allows it, you can also attach pictures of a sample, which go as they are. To learn more, see [What ALive AI sends to the AI provider](what-alive-ai-sends.md#pictures-of-a-sample).

| Feature | Where you find it | What it does |
|---|---|---|
| [Describe a workspace](describe-a-workspace.md) | Workspace Studio, **+** menu and the open workspace's **…** menu | Designs a new workspace (datasets, views and pages) from your description, or from a description of pictures you attach, and changes the result as you ask. |
| [Improve or explain a workspace](improve-or-explain-a-workspace.md) | Workspace Studio, the open workspace's **…** menu | Proposes changes to the open workspace, or explains what it shows. |
| [Write, fix or explain a script](script-assistant.md) | The code editor of a code dataset (**Assistant** menu), or **Fix with AI…** on a failed script in a Studio viewer run | Writes a dataset script, fixes one that doesn't compile or failed, or explains it. |
| [Suggest views](suggest-views.md) | The workspace viewer, **Views** menu | Proposes list, pivot, chart, KPI and slicer views (arranged in panes) for one dataset from its columns. Available to workspace administrators and users with **ALive Workspaces Suggest Views**. |
| [Ask a question](ask-a-question.md) | The workspace viewer, **Views** menu | Answers a question about the loaded data with one filtered view. The names it finds in the data are hidden before the question is sent. Available to the same users as **Suggest views**. |

## What you need

- ALive Analysis, with ALive Workspaces. ALive AI depends on it.
- The **ALive Pro + AI** plan in online production environments (sandboxes are open for evaluation).
- An account with an AI provider and its key. Your administrator chooses the provider: Anthropic, OpenAI, Azure OpenAI, Google Gemini, Mistral, or another OpenAI-compatible service. Requests are billed by that provider to your organization. To learn more, see [AI providers](providers.md).
- The Copilot capability **ALive Workspace Assistant** active on the **Copilot & agent capabilities** page.
- An ALive AI administrator who sets it up and agrees to the provider's notice. To learn more, see [Set up ALive AI](set-up-alive-ai.md).
- The right permission sets. To learn more, see [ALive AI permissions](permissions.md).

## Review and control

- Each feature starts only when you ask, and opens a Copilot dialog where you see the result first. You keep it or discard it. **Ask a question** has no dialog: its view opens at once, with the filters it uses listed above it, and **Remove this view** deletes it.
- A new workspace you keep is saved, and only administrators see it until you share it. An improvement you keep replaces the workspace after a confirmation, and **Undo all changes since opening…** brings the old one back until you leave the workspace. A script you keep opens unsaved in the editor (one undo brings the old script back). In the viewer, kept **Suggest views** are saved only as your own personal views until an administrator chooses **Save as default views for all users…** from a Studio run.
- The assistant compiles scripts but never runs them. Workspace scripts run in a sandbox that can't change data.
- Each dialog shows **Sent to the AI Provider**, which opens the exact text of the last request (**What was sent** for a question). Administrators see every request in the request log.

## What ALive AI is not for, and its limits

- It can't read your figures, so it can't tell you a total or a trend in words, or notice that a result looks wrong. **Ask a question** answers with a view, and ALive Analysis calculates its figures.
- It doesn't post documents or change data, and workspace users don't see it unless an administrator assigns them **ALV AI User** and **ALive Workspaces Suggest Views** (which grants **Suggest views…** and **Ask a question…** in the viewer only).
- A proposal can be wrong: a table that doesn't answer your question, a filter that is too broad, a period you didn't mean. Review the datasets and run the workspace before you share it.
- It designs with the tables an administrator lists (28 standard tables by default), plus the tables a workspace or script already uses when you ask to improve, explain or fix it.
- Results, speed and cost depend on the provider and model your administrator chose.

## Related information

- [What ALive AI sends to the AI provider](what-alive-ai-sends.md)
- [Set up ALive AI](set-up-alive-ai.md)
