---
title: ALive Analysis overview
description: What the ALive Analysis app contains, which page each kind of user starts from, and which permission sets to assign.
---

# ALive Analysis overview

ALive Analysis adds interactive workspaces and a visual query designer to Business Central, so users can analyze business data without leaving it.

## What the app contains

| Feature | What it does |
| --- | --- |
| ALive Workspaces | Analysis dashboards built from one or more datasets. A dataset gets its rows from a query, a script, a Business Central report, a financial report, a table typed or pasted from Excel, or an append of other datasets. Users explore the rows as lists, pivots, charts, KPI tiles, slicers, and a spreadsheet view arranged in panes and pages. |
| Query Designer | A visual designer for the queries that feed workspaces. See [Query Designer](query-designer.md). |

ALive Analysis is a standalone Business Central extension. When the optional **ALive AI** extension is also installed, it adds an AI assistant to the Workspace Studio, the script editor, and the workspace viewer. See [ALive AI](../ai/).

## Where to start

Search for these pages with **Tell me**.

| Page | Who uses it | What it's for |
| --- | --- | --- |
| **ALive Workspaces** | Everyone who runs workspaces | Lists the workspaces you're allowed to run (grouped by group when used) and opens them. See [ALive Workspaces](alive-workspaces-page.md). |
| **ALive Workspace Studio** | Workspace administrators | Create, design, share, export and import workspaces. See [Create a workspace in the Workspace Studio](workspace-studio.md). |
| **Set up ALive Workspaces** (Assisted Setup) | Workspace administrators | Guided first-time setup to pick starter templates, assign permission sets, and open the Studio. |

Users also see the **ALive Workspaces** card on five standard Role Centers (Business Manager, Accountant, Accounting Manager, CEO and President, and Sales Manager), and can open workspaces from customer, vendor, item and other cards and lists with the **ALive Workspaces** action. See [Open a workspace from a card or list](workspace-open-in-context.md).

## Permission sets

| Permission set | Assign it to |
| --- | --- |
| ALive Workspaces Admin | People who design workspaces and decide who can run them. They can run every workspace. |
| ALive Workspaces User | People who run workspaces. They also need access to each workspace they run. |
| ALive Workspaces Scheduler | Workspace users who may schedule workspaces to run in the background, in addition to ALive Workspaces User. See [Schedule a workspace to run in the background](workspace-schedule.md). |
| ALive Workspaces Suggest Views | Workspace users who may use **Suggest views…** and **Ask a question…** in the viewer (when ALive AI is installed), in addition to ALive Workspaces User and ALive AI User. |

A user who only has a user permission set sees nothing until an administrator shares a workspace with one of the user's permission sets. See [Who can see and run workspaces](workspace-permissions.md).

## Plans

- **Free:** Every user can run all 55 starter templates (including adapting their views, layout, and settings) and preview queries in the Query Designer (first 1,000 rows).
- **Pro:** Required in online production environments to run your own custom workspaces (custom queries, scripts, reports, financial reports, typed tables, multi-company queries, and extension tables) and full query runs.
- **Pro + AI:** Adds the optional [ALive AI](../ai/) assistant. Sandboxes are open for evaluation without a paid plan.

## Your data stays protected

ALive Analysis reads business data with each user's own Business Central permissions. Running a workspace doesn't change business data: scripts can't write to the database, and anything a report or financial report writes while it runs is rolled back.

## Next steps

- [ALive Workspaces overview](workspaces-overview.md)
- [Starter templates](workspace-templates.md)
