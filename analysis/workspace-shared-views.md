---
title: Share a view
description: How to share a view with the other users of a workspace, what they can read of it, how to add a view that someone shared, and how to remove a shared view.
---

# Share a view

You can share a view you made with everyone who may open the workspace. They add a copy to their own views, and the copy shows their own data.

Use it when a colleague needs the same view. To change what every user starts from, an administrator [saves the default views](workspace-views-and-pages.md#save-the-default-views-for-all-users) instead.

## Before you start

- Everyone who may open the workspace can share views and add shared ones. No other permission set is needed.
- The view's dataset has run.
- The view is a **List**, **Pivot**, **Graphics**, **KPI** or **Text** view. **Slicer** and **Sheet** views can't be shared.

## Share one of your views

1. Choose the view's tab, or right-click it, and choose **Share this view…**.
2. In **View name**, enter the name that the others will see.
3. Read the list under **They can read what goes with it:**. See [What is shared](#what-is-shared).
4. Choose **Share**.

The others find the view in the **Views** menu, under **Shared views…**. They don't get a message, so tell them it's there.

To share a newer version, share the view again under the same name: it replaces the one you shared before. It never replaces a view that someone else shared under that name.

## Add a shared view

1. Open the **Views** menu and choose **Shared views…**. The list shows the latest first, each with its dataset, who shared it and when.
2. Select a view and choose **Add to my views**.

The view opens on a new page named after it. It's now one of your own views: change, move or delete it as you like. If its owner shares a newer version or removes it, your copy doesn't change. To get the newer version, add it again.

## What is shared

| | Shared |
| --- | --- |
| The view's mode, fields, sorting and settings | Yes |
| The filters that apply to the view, with their values | Yes. Page filters, slicer choices and clicks in other views become filters of the shared view, so it shows what you see. |
| Highlight rules, with their values | Yes |
| Calculated columns, with their formulas | Those the view uses. A **Text** view takes all of its dataset's. |
| The text of a **Text** view | Yes, as you wrote it. Its live numbers are calculated from each user's own data. |
| Rows of data | No |

> [!IMPORTANT]
> Everyone who may open the workspace can read the values in the filters, the highlight rules and the formulas, such as the name of a customer you filter by, and what you wrote in a **Text** view. Remove what they shouldn't see before you share the view.

Each user sees the view over the data of their own run, with their own Business Central permissions. Your figures and theirs can therefore differ.

## Remove a shared view

In **Shared views…**, choose the bin (**Remove**) next to the view and confirm. You can remove the views you shared; a workspace administrator can remove any of them. Everyone who added the view keeps their copy.

## Limits

- Shared views belong to the workspace, in all companies. A filter value from one company may find nothing in another.
- A view whose dataset is no longer in the workspace stays in the list but can't be added.
- If a column's type has changed since the view was shared, the copy opens without that column.
- Renaming the workspace keeps its shared views, and deleting it deletes them. A copy made with **Duplicate…** and an exported workspace don't contain them.

## Related information

- [Use the workspace viewer](workspace-viewer.md)
- [Arrange views in panes and pages](workspace-views-and-pages.md)
- [Who can see and run workspaces](workspace-permissions.md)
