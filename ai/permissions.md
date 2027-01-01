---
title: ALive AI permissions
description: Which permission sets ALive AI administrators, workspace designers, and users who ask for suggested views or ask questions need, and what each one allows.
---

# ALive AI permissions

ALive AI has two permission sets: one for the administrator who sets it up, and one for users who call the assistant (combined with ALive Analysis permission sets to control which assistant features they can use).

## Permission sets

| Permission set | Name | What it allows |
|---|---|---|
| **ALV AI Admin** | ALive AI Admin | Everything in **ALV AI User**, plus: change the **ALive AI Setup** page and the **Providers** list, manage **Tables for New Designs** (adding a table also needs **ALV Workspace Admin**), set and delete provider keys, agree to a provider notice or withdraw the agreement, run **Test Connection**, read and delete entries in the **ALive AI Requests** log, and open **AI Instructions**. |
| **ALV AI User** | ALive AI User | Use the assistant through the setup an administrator made: describe, improve and explain workspaces, write, fix and explain scripts (for workspace admins), and suggest views and answer questions (for workspace admins or users with **ALV WS Suggest Views**). The setup is read-only, and the request log is written by ALive AI only. |

Having write permission on the ALive AI setup is what makes a user an ALive AI administrator. **ALV AI Admin** gives it, and so does SUPER.

## Combining with ALive Analysis roles

- Designing workspaces and scripts (**Describe a workspace**, **Improve this workspace**, **Explain this workspace**, **Write / Fix / Explain a script**) requires **ALV Workspace Admin** (ALive Workspaces Admin) alongside **ALV AI User** (or **ALV AI Admin**).
- **Suggest views…** and **Ask a question…** in the workspace viewer work in any run for:
  - workspace administrators (**ALV Workspace Admin** + **ALV AI User**), or
  - workspace users who hold **ALV Workspace User** (with access to the workspace) + **ALV WS Suggest Views** (ALive Workspaces Suggest Views, assigned directly or through a security group) + **ALV AI User**. Suggested views and answers stay personal to that user.

## Who needs what

| Role | Permission sets |
|---|---|
| Sets up ALive AI | **ALV AI Admin** (plus **ALV Workspace Admin** to add tables to **Tables for New Designs**) |
| Designs workspaces with the assistant | **ALV AI User** and **ALV Workspace Admin** |
| Sets up ALive AI and designs workspaces | **ALV AI Admin** and **ALV Workspace Admin** |
| Runs workspaces and uses **Suggest views…** and **Ask a question…** | **ALV AI User**, **ALV Workspace User**, and **ALV WS Suggest Views** (plus access to the workspace) |
| Only runs workspaces | Nothing from ALive AI. These users never see the assistant. |

## The Copilot capability

Turning the **ALive Workspace Assistant** capability on or off on the **Copilot & agent capabilities** page is a Business Central administration task, separate from ALive AI's permission sets. When the capability is off, ALive AI sends nothing, whatever the user's permissions.

## Messages you might see

| Message | What to do |
|---|---|
| Only an ALive AI administrator can change the key of an AI provider. | Ask a user with **ALV AI Admin** to set or delete the key. |
| Only an ALive AI administrator can agree to the notice of an AI provider or withdraw the agreement. | Ask a user with **ALV AI Admin** to open the notice and agree. |
| Only a workspace administrator can design workspaces. | Get the **ALV Workspace Admin** permission set from ALive Analysis. |
| You do not have permission to ask for suggested views. Ask your administrator for the "ALV WS Suggest Views" permission set. | Assign **ALV WS Suggest Views** (directly or via a security group) alongside **ALV Workspace User** and **ALV AI User**, or assign **ALV Workspace Admin**. |
| To add a table, you also need the ALV Workspace Admin permission set of ALive Analysis... | Assign **ALV Workspace Admin** alongside **ALV AI Admin** before adding rows to **Tables for New Designs**. |

## Related information

- [Set up ALive AI](set-up-alive-ai.md)
- [Usage caps and the request log](caps-and-request-log.md)
