---
title: Query datasets
description: How to add a query dataset to a workspace, how its Ask at run fields, companies and drilldown work, and what to know about large results.
---

# Query datasets

A query dataset reads Business Central tables through a query that you design in the Query Designer, and is the most common kind of workspace dataset.

## Add a query dataset

1. In the **ALive Workspace Studio**, in the **Datasets** panel, choose **Add** > **Query…**. The Query Designer opens on an empty query.
2. Design the query, then save it with Ctrl+S, or save and close the designer with the back arrow (F4). To learn how, see [Query Designer](query-designer.md).

If you close the designer another way with unsaved changes, you're asked **Discard the changes to the query of dataset "\<dataset\>"?** Choose **Yes** to lose them, or **No** to keep them and save the workspace.

The Studio then creates one layout column per field of the query. A dataset that still has its default name takes the name of the query's main data item.

To make a variant of a query you already have in the workspace, choose **Duplicate** in the dataset's **⋯** menu, and then edit the copy.

The query is stored inside the workspace. To change it, choose the pencil (**Edit the query…**) on the dataset.

## Filters at run

Fields that you mark **Ask at run** in the Query Designer are asked for when a user runs the workspace, in Business Central's filter dialog. Each user's answers are remembered for that user and company, and **Refresh** reuses them. When several datasets ask for filters, one run dialog asks for the shared **Period**, **Companies** and dimension filters. See [Ask for filters at run](workspace-run-options.md).

## Several companies

A multi-company query runs in several companies and adds a **Company** column. If its company column asks at run, the run dialog's **Companies** field fills it in. A multi-company query has no drilldown to Business Central pages.

## Drilldown

A query dataset can open Business Central pages from its cells without any setup:

- A field of the table's primary key opens its record, for example a customer number opens the customer.
- A field related to another table opens the related record.

FlowFields, totals and generated date columns don't drill down automatically. You can set any column to open a page of your choice. See [Drill down to source rows and Business Central pages](workspace-drilldown.md).

## Large results and isolation

A query dataset defaults to **1,000,000** rows (`Max rows`). Clear **Max rows** in the dataset settings for no limit. For very large tables:

- Use totals in the query to group the rows on the server, so fewer rows travel.
- Set **Max rows** in the dataset settings to cap the run.
- Use **Ask at run** filters so users load only what they need.
- Turn on **Only read committed entries** (under **Advanced** in dataset settings) when you want a query, especially in a scheduled snapshot, to skip uncommitted rows from an in-progress posting.

## Permissions

A query reads data with the permissions of the user who runs the workspace, including security filters. A user who can't read one of the query's tables gets the message **You do not have permission to read table** followed by the table.

## Related information

- [Add and manage datasets](workspace-datasets.md)
- [Filter views and pages](workspace-filters.md)
