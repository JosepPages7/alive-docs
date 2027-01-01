---
title: Set up ALive AI
description: Step-by-step setup of ALive AI on the ALive AI Setup page, from the Copilot capability to a successful connection test.
---

# Set up ALive AI

An ALive AI administrator sets up ALive AI once per environment on the **ALive AI Setup** page, or by running the **Set up ALive AI** guide from Business Central's **Assisted Setup** page.

## Before you start

- ALive Analysis and ALive AI are installed.
- In an online production environment, users who run the assistant need the **ALive Pro + AI** plan (sandboxes are open for evaluation).
- You have the **ALV AI Admin** permission set (or SUPER). To learn more, see [ALive AI permissions](permissions.md).
- You have an account and a key with an AI provider. To choose one, see [AI providers](providers.md).

## Set up ALive AI

1. Choose the search icon, enter **ALive AI Setup**, and then choose the related link.
2. Check that the **Copilot Capability** field shows **Active**. If it shows **Not active**, choose the field (or the **Copilot and Agent Capabilities** action), and activate **ALive Workspace Assistant** on the **Copilot & agent capabilities** page.
3. In the **Providers** list, find the row of your provider and fill in **Endpoint** and **Model**. Some providers come with a default endpoint or model. The provider pages say what to enter.
4. On the same row, choose **Set Key**, enter the key in the **Provider Key** dialog, and then choose **OK**. The **Key** column changes to **Set**.
5. In the **General** section, choose the provider in the **Provider** field.
6. Turn on **Enabled**. The **Before ALive AI Sends Anything** page opens with the provider's notice. Read it and choose **Agree**. To learn more, see [The provider notice](provider-notice.md). If your extensions have tables the assistant doesn't find yet, a notification says how many. Choose **Review tables** to add them, now or later. To learn more, see [Add tables from extensions](#add-tables-from-extensions).
7. Optionally, set the caps and **Log Retention (Days)**, and choose **Tables for New Designs** to change the tables the assistant designs with. To learn more, see [Usage caps and the request log](caps-and-request-log.md) and [Tables for new designs](#tables-for-new-designs).
8. Choose **Test Connection**. ALive AI sends two short, fixed requests. When they succeed, a message names the model, the number of requests and the tokens.
9. Check that the **Status** field shows: "Ready: requests are sent to the chosen provider."
10. Give the users who design workspaces **ALV AI User** and **ALV Workspace Admin** (from ALive Analysis). To let non-admin workspace users use **Suggest views…** and **Ask a question…** in the viewer, assign **ALV AI User**, **ALV Workspace User**, and **ALV WS Suggest Views**.

Users who have the Workspace Studio open must close and reopen it to see the assistant's actions.

## Fields in the General section

| Field | What it does |
|---|---|
| **Enabled** | Turns ALive AI on or off for everyone. When it's off, the assistant's actions don't show and nothing is sent. |
| **Provider** | The AI provider every request goes to. Its endpoint, model and key are set in the **Providers** list. |
| **Copilot Capability** | Shows whether **ALive Workspace Assistant** is active. When it isn't, nothing is sent. Choose the value to open the **Copilot & agent capabilities** page. |
| **Status** | Shows whether a request would be sent now, or what is missing. |
| **Tables for New Designs** | How many tables the assistant can find and design with. Choose the value to add or remove tables. To learn more, see [Tables for new designs](#tables-for-new-designs). |
| **Extension Tables Not Listed** | How many tables of your installed extensions the assistant doesn't find yet. Choose the value to add some of them. Shows only when you also have the **ALV Workspace Admin** permission set. To learn more, see [Add tables from extensions](#add-tables-from-extensions). |
| **Allow Pictures** | Whether users can attach pictures of a sample when they describe a workspace. Off by default. To learn more, see [Allow pictures of a sample](#allow-pictures-of-a-sample). |

The caps, **Log Retention (Days)**, **Requests This Month** and **Tokens This Month** are described in [Usage caps and the request log](caps-and-request-log.md).

## Actions

| Action | What it does |
|---|---|
| **Test Connection** | Sends two short, fixed requests to check the endpoint, the model, the key and that the model calls tools. Both show in the request log. |
| **Provider Notice** | Opens the chosen provider's notice, to agree or withdraw. |
| **Requests** | Opens the **ALive AI Requests** page. |
| **AI Instructions** | Shows the instructions ALive AI gives the AI model, the tools it offers and the tables it may use. |
| **Copilot and Agent Capabilities** | Opens the **Copilot & agent capabilities** page. |

## Tables for new designs

The **Tables for New Designs** page lists the tables the assistant finds when you describe a new workspace, when it adds a dataset, and when it writes a script. To open it, choose the value of **Tables for New Designs** on the **ALive AI Setup** page.

- The list starts with the 28 standard tables described in [Describe a workspace](describe-a-workspace.md#tables-the-assistant-can-use).
- To add tables of your extensions, choose **Add Tables from Extensions**. To learn more, see [Add tables from extensions](#add-tables-from-extensions).
- To add another standard table, or a custom one whose number you know, choose **New** and enter its **Table No.**. Only a table that can be used in a workspace can be added. Any other gets: "Table `<n>` cannot be used in a workspace, so the assistant cannot design with it either."
- To keep the assistant from finding a table, delete its row.
- **Restore Defaults** replaces the list with the 28 standard tables. The tables you added are removed from it.

The list doesn't limit what is sent about a workspace or script that already exists. When you ask the assistant to improve, explain or fix one, it's sent with the tables it already reads, in the list or not. Reports aren't in the list: the assistant can use any report that returns data. Only ALive AI administrators can change the list, and to add a table they also need the **ALV Workspace Admin** permission set of ALive Analysis. Without it, adding a table shows: "To add a table, you also need the ALV Workspace Admin permission set of ALive Analysis: the tables a workspace can use are offered to workspace administrators only."

### Add tables from extensions

The assistant doesn't find the tables of your extensions until you add them. You don't need to know their numbers:

1. Choose **Review tables** in the notification that shows when you turn ALive AI on, the value of **Extension Tables Not Listed** on the **ALive AI Setup** page, or **Add Tables from Extensions** on the **Tables for New Designs** page.
2. The **Tables from Extensions** page lists the tables that aren't in the list yet, with their extension and publisher. Select one or more, and then choose **OK**.
3. Confirm. Nothing is added before you do.

> [!IMPORTANT]
> When you add a table, its names and field definitions can be sent to the AI provider. Its records never are.

- The page lists tables of extensions that aren't published by Microsoft, and only those a workspace can use. To add a table of a Microsoft extension, choose **New** on the **Tables for New Designs** page.
- Looking for these tables sends nothing to the AI provider.
- Custom fields that an extension adds to a table in the list, such as Customer, are already included.
- After you install another extension, check **Extension Tables Not Listed** again.

## Allow pictures of a sample

With **Allow Pictures**, users can attach pictures of a sample, such as a screenshot of a report or a drawing, when they [describe a workspace](describe-a-workspace.md#start-from-pictures-of-a-sample). The AI provider describes the pictures, and the user corrects the description before the workspace is designed.

1. On the **ALive AI Setup** page, in the **General** section, turn on **Allow Pictures**.
2. Read the question: "The pictures users attach can show real business data, such as customer names and amounts. They go to the AI provider as they are: ALive AI hides nothing in them. Users are told so each time before they send them. Allow pictures on behalf of your organization?"
3. Choose **Yes** to allow them. With **No**, the field stays off.

- Business Central doesn't keep the pictures. The request log shows only their size. To learn more, see [What ALive AI sends to the AI provider](what-alive-ai-sends.md#pictures-of-a-sample).
- The **Azure OpenAI** provider takes no pictures, even when **Allow Pictures** is on.
- With the other providers, choose a model that can read images.
- To stop, turn **Allow Pictures** off. No more pictures are sent, not even from a dialog that is already open.

## Sandbox environments

- A sandbox blocks outbound calls from extensions until they are allowed. On the **Extension Management** page, select **ALive AI**, choose **Configure**, and turn on **Allow HttpClient Requests**. (The **Azure OpenAI** provider sends through Business Central's own Azure OpenAI module instead of `HttpClient`.)
- In an environment copied into a sandbox, ALive AI and **Allow Pictures** are off, the keys are deleted and the notice agreements withdrawn. Endpoints, models, caps, the tables for new designs and the request log stay.

The setup applies to all companies in the environment.

## Related information

- [AI providers](providers.md)
- [Troubleshoot ALive AI setup](troubleshoot-setup.md)
