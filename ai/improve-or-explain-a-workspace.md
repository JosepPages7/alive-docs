---
title: Improve or explain a workspace
description: How to have ALive AI propose improvements to the workspace open in the Workspace Studio, or explain what it shows.
---

# Improve or explain a workspace

**Improve this workspace** proposes changes to the workspace open in the Workspace Studio, and **Explain this workspace** explains what it shows and how.

Both work on the workspace as it is on screen. Before the workspace is sent, its filter values, script values and report options are hidden from the AI model. To learn more, see [What ALive AI sends to the AI provider](what-alive-ai-sends.md).

## Improve a workspace

1. In the **ALive Workspace Studio**, open the workspace.
2. Open the workspace menu (**…**) and choose **Improve this workspace…**.
3. In the **Improve this workspace** dialog, optionally say what should be better: faster datasets, another breakdown, a figure to add. Or choose a sample: **Faster** or **Compare with last year**.
4. Choose **Generate**.
5. Review the result, and then choose **Keep it** or **Discard it**. To change something first, describe it in **Change the Result** and choose **Regenerate**.

| Field | What it shows |
|---|---|
| **What Changes** | What the AI model changed in the workspace and why. After you change the result, it says what the last change did. |
| **Changed Datasets** | Each dataset the AI model changed, added, or removed, with its tables, in all steps together. |
| **Query Advisor Tips** | The Query Advisor tips the changed datasets still have. Review them in the Query Designer. |
| **Change the Result** | Empty. Type here what should be different. |
| **Sent to the AI Provider** | How many requests the improvement took and their tokens, its changes included. Choose the value to see the exact text of the last request, with the hidden values as placeholders. |

**Change the Result** works as it does when you [describe a workspace](describe-a-workspace.md#change-the-result): the assistant continues from the improvement on screen. When the box is empty, **Regenerate** improves your original workspace again, and the improvement on screen is lost.

When you choose **Keep it**, you're asked **Replace the workspace "\<name\>" with the improved version? It is saved at once, and users who run the workspace see it.** Choose **Yes** to replace it, or **No** to leave the workspace as it was. **Discard it** also leaves the workspace as it was.

To go back after you replaced it, choose **Undo all changes since opening…** in the workspace menu (**…**) before you leave the workspace. It also undoes everything else you changed since you opened the workspace.

### What an improvement changes

- Only the datasets the assistant changes or adds. The other datasets, with their layouts and views, stay as they are.
- A changed dataset keeps its layout, settings and views. A report or financial report dataset that keeps the same report keeps its options.
- The assistant can't create or change a [typed table dataset](../analysis/workspace-typed-table-dataset.md). It sees the names and types of its columns, never its rows.
- An added dataset runs once a view of the viewer shows it.
- The assistant can also rework the views and pages. A view it keeps stays as it is, and a view it rebuilds keeps its filters, column widths and formats. Existing **Sheet** and **Text** views are always preserved as-is, and the assistant can add a new **Sheet** view when you explicitly ask for one (if none exists yet). Review the views before you leave the workspace, while you can still undo: other views the assistant leaves out are removed.
- The assistant can also remove datasets you no longer need (together with their views and translations), while always keeping at least one dataset and preserving any dataset that another kept append or script-output dataset depends on.
- Besides the tables for new designs, the assistant can use the tables the workspace already reads, custom ones included. The workspace is sent with all its datasets.

## Explain a workspace

1. In the **ALive Workspace Studio**, open the workspace.
2. Open the workspace menu (**…**) and choose **Explain this workspace…**. The **Explain this workspace** dialog opens and starts the explanation at once.
3. Read the **Explanation**: what the workspace shows, each dataset, and the views and pages.
4. Optionally, type a question and choose **Regenerate** to ask again.
5. Choose **Close**.

An explanation changes nothing and isn't stored.

> [!IMPORTANT]
> Never type business data in the dialog. Your text is sent to the AI provider with the workspace.

## Related information

- [Describe a workspace](describe-a-workspace.md)
- [What ALive AI sends to the AI provider](what-alive-ai-sends.md)
- [Troubleshoot the assistant](troubleshoot-assistant.md)
