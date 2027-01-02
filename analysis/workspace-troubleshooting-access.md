---
title: Troubleshoot opening and saving workspaces
description: The messages users and administrators can get when opening, sharing, saving, renaming or importing workspaces, what causes them and how to fix them.
---

# Troubleshoot opening and saving workspaces

Find the message you see, then follow the fix. Parts in angle brackets, such as \<name\>, are replaced by the names from your workspace.

For messages while a workspace runs, see [Troubleshoot running workspaces](workspace-troubleshooting-run.md).

## Access

### You do not have permission to use workspace "\<name\>". Contact an administrator to be added to one of its permission sets.

The workspace isn't shared with any permission set you have. An administrator adds one of your permission sets on the workspace's **Permissions…** page, or assigns you a permission set already listed there. A listed set must be assigned to you or to your security group; a set that is only included in another permission set doesn't count. See [Who can see and run workspaces](workspace-permissions.md).

### Only workspace administrators can do this (write permission on the workspace table is required).

You tried to open the **ALive Workspace Studio**, share a workspace, or export or import workspaces without the **ALive Workspaces Admin** permission set. Ask an administrator to assign it if you design workspaces.

### Save the default views from the Workspace Studio: run the workspace from there.

Default views can only be saved from a viewer opened with **Run** in the Studio. The same applies to **Add columns to a dataset**.

### You do not have permission to ask for suggested views. Ask your administrator for the "ALV WS SUGGEST VIEWS" permission set.

You tried to use **Suggest views…** or **Ask a question…** (with ALive AI) without being a workspace administrator or holding **ALive Workspaces Suggest Views** (in addition to **ALive Workspaces User** and **ALive AI User**). Ask an administrator to assign it.

### This is a custom workspace, and running it needs the ALive Pro plan. The workspaces made from a template run without it.

In an online production environment, running a custom workspace (or setting up a report dataset, which runs the report) requires the **ALive Pro** plan. Workspaces created from the 55 starter templates run on the **Free** plan while their data sources stay unchanged; in the Studio, choose **Restore the template** to revert edited sources if needed.

### Several permission sets named "\<permission set\>" exist (in different scopes or extensions). Use the lookup to pick the exact one.

On the **Permissions** page, choose the permission set with the lookup instead of typing it.

### The ALive Workspaces page is empty

When no workspaces appear, a banner explains why: administrators see a link to **Open Workspace Studio** to create workspaces, and users see a notice that no workspace is shared with them yet. See [ALive Workspaces](alive-workspaces-page.md).

## Shared views

### The view cannot be shared: it needs a name and a dataset of this workspace.

The dataset of the view was removed from the workspace after you opened it. Close the workspace, open it again, and share a view of a dataset it has now.

### The view is too large to share (\<n\> characters, at most \<n\>).

The view carries too much with it, usually a filter with thousands of selected values. Use a condition, such as **contains** or **≥**, instead of selecting the values one by one, and share it again.

### Only \<user\> or a workspace administrator can remove this shared view.

You can remove only the views you shared. Ask the person named in the message or an administrator. See [Share a view](workspace-shared-views.md#remove-a-shared-view).

### This view is no longer shared.

Someone removed the view while you had the list open. Ask its owner to share it again.

## Opening from a card or list

### No workspace opens from \<Customer\>. An administrator can add one in the Workspace Studio: Workspace settings, Open from.

No workspace you can run is set to open from this kind of record. An administrator selects the record under **Open from (card and list)** in the workspace settings and shares the workspace with you. See [Open a workspace from a card or list](workspace-open-in-context.md).

### \<G/L Account 40000 · Revenue\> is a heading: no entries are posted to it. Open a posting or a total account instead.

Heading accounts have no amounts. Choose the action on a posting or total account.

### ALive Workspaces can open in the context of a record with a one-field key only (\<table\> has \<n\>).

An extension added the action to a page whose records have a key of several fields. Workspaces can open only for records with a one-field key.

## Saving and naming

The Studio saves every change as you make it, so these messages can appear while you work. See [Changes are saved as you make them](workspace-studio.md#changes-are-saved-as-you-make-them).

### The workspace "\<name\>" was changed since you opened it here (in another Studio, or by "Save as default views for all users" in the viewer). Replace that version with yours? If you choose No, that version opens here and your last change is lost.

Someone changed the workspace after you opened it. Choose **No** to open their version, and then make your last change again. Choose **Yes** only if your version should replace theirs.

### The workspace "\<name\>" does not exist any more: it was renamed or deleted since you opened it here. Create it again with your version? If you choose No, another workspace opens here.

Someone renamed or deleted the workspace after you opened it. Choose **No** if it was renamed, and then open it under its new name and make your last change again. Choose **Yes** to create it again under the old name. The new one has no permissions, so share it before users can run it.

### The workspace "\<name\>" could not be saved: \<reason\>

Your last change isn't saved, and the message says why. Correct the cause, and then make another change: the Studio saves everything on screen.

### Your last changes to the workspace "\<name\>" could not be saved: \<reason\> Continue without them?

You're leaving the workspace, or doing something that needs it saved, after a change that couldn't be saved. Choose **No** to stay and correct the cause. Choose **Yes** to go on and lose those changes.

### Undo all changes made to the workspace "\<name\>" since you opened it here? Users who run it get that version back.

You chose **Undo all changes since opening…**. Choose **Yes** to go back to the workspace as it was when you opened it. You lose everything you changed since then.

### The workspace name is not valid. It cannot contain any of the following characters: \ / : * ? " < > |

Remove those characters from the name. The name is also the export file name.

### A workspace named "\<name\>" already exists. Please use a different name.

Names must be unique, whatever the capitalization.

## Importing

### The ALive Workspace: "\<name\>" already exists. Do you want to overwrite it?

Choose **Yes** to replace the workspace with the one in the file. It keeps its permissions, and its users' views reset to the imported default views.

### The file "\<file\>" does not contain an ALive workspace. / The file "\<file\>" does not contain a workspace definition.

The `.zip` file doesn't come from a workspace export. Export a workspace from the **ALive Workspace Studio** (**…** > **Export…** or **Export all…**) and import that file instead.

### The file "\<file\>" does not contain a valid list of datasets. / Dataset \<n\> of the file "\<file\>" has an unknown source kind: "\<kind\>". The file may come from a newer version of ALive Analysis.

Nothing was imported, and your workspaces are unchanged. The file was edited by hand or by another tool, or it comes from a newer version of ALive Analysis. Export the workspace again from the Studio, or update ALive Analysis here and import the file again.

## Related information

- [Who can see and run workspaces](workspace-permissions.md)
- [Manage workspaces](workspace-manage.md)
