---
title: Who can see and run workspaces
description: The difference between workspace administrators and users, which permission sets to assign, and how to share a workspace with a permission set.
---

# Who can see and run workspaces

Access to ALive Workspaces has two levels: administrators design and share workspaces, and users run only the workspaces shared with them.

## Administrators and users

| | Administrator | User |
| --- | --- | --- |
| Permission set | **ALive Workspaces Admin** (or SUPER) | **ALive Workspaces User** |
| Open the **ALive Workspace Studio** | Yes | No |
| Create, change, delete, export and import workspaces | Yes | No |
| Run workspaces | All of them | Only those shared with one of the user's permission sets |
| Share workspaces (**Permissions…**) | Yes | No |
| Save default views for all users | Yes, from a viewer opened in the Studio | No |
| Change their own views, filters and calculated columns | Yes | Yes |
| [Share a view](workspace-shared-views.md) with everyone who may open the workspace, and add shared views | Yes | Yes |
| Remove a shared view | Any | Only those they shared |
| Export a view to Excel or CSV | Yes (also needs Business Central's `EXCEL EXPORT ACTION`) | Yes (also needs Business Central's `EXCEL EXPORT ACTION`) |
| Schedule workspaces in the background | Yes | With **ALive Workspaces Scheduler** |
| Suggest views and ask questions in the viewer (with ALive AI) | Yes | With **ALive Workspaces Suggest Views** and **ALive AI User** |

Both base permission sets include what ALive Analysis itself needs to run every kind of dataset, including scripts. Access to the business data comes from the user's other permission sets.

## Share a workspace

A workspace is shared with permission sets, not with individual users. A user can run it when they have the **ALive Workspaces User** permission set and at least one of the permission sets listed for the workspace. The user can hold that permission set directly or through a security group, in the current company or in all companies.

A permission set counts only when it is assigned to the user or to their security group. A set that is only included in another permission set doesn't count: list the set that is assigned to the users. The same applies to the **ALive Workspaces Scheduler** and **ALive Workspaces Suggest Views** permission sets: assign them directly or through a security group.

1. In the **ALive Workspace Studio**, open the workspace menu (**…**) of the workspace, or right-click any workspace, and choose **Permissions…**.
2. On the **Workspace Permissions** page, add a line and choose the permission set in **Permission Set**. Use the lookup to pick the exact set when several have the same name.
3. Close the page. The change applies the next time users open or run the workspace.

| Field | What it shows |
| --- | --- |
| **Permission Set** | The permission set whose members may run the workspace. |
| **Name** | The name of the permission set. |
| **Scope** | **System** for a set defined by an extension, **Tenant** for a set created by users. |
| **Extension** | The extension that defines the permission set. |

To stop sharing, delete the line. A workspace without lines can be run only by administrators. New workspaces, copies made with **Duplicate…**, imported workspaces and workspaces created from templates start without lines.

Tip: create one permission set per audience, such as a sales team set, assign it to the users or their security group, and share the relevant workspaces with it.

## What users see

Users find their workspaces on the **ALive Workspaces** page, which lists only what they may run. The **ALive Workspaces** action on cards and lists also opens only workspaces they may run. These checks also apply when the workspace runs, not only in the lists.

## Data permissions still apply

Sharing a workspace doesn't give access to data. Each user sees only what their own Business Central permissions allow: queries respect read permissions and security filters, scripts run with the user's permissions, and a report or financial report runs with the user's own rights to it and its tables. Tables and fields marked `Access = Internal` by an extension are never offered or read in ALive Analysis.

Sharing controls which workspaces a user can see and run. It doesn't hide workspace designs at the database level: the **ALive Workspaces User** permission set can read every workspace definition.

## Related information

- [ALive Workspaces](alive-workspaces-page.md)
- [Troubleshoot opening and saving workspaces](workspace-troubleshooting-access.md)
