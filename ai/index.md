---
title: ALive AI
description: Help for ALive AI, the AI assistant that designs ALive Analysis workspaces and scripts in Business Central.
---

# ALive AI

ALive AI is a separate, optional add-on extension for ALive Analysis in Business Central. Without installing it, ALive Analysis works on its own and never contacts any AI service.

> [!NOTE]
> When installed, ALive AI sends schema metadata only (table and field definitions, never record values) to the AI provider your administrator chooses. The one exception is off by default: [pictures of a sample](what-alive-ai-sends.md#pictures-of-a-sample) that users attach, when an administrator allows them.

## Get started

- [ALive AI overview](alive-ai-overview.md): what ALive AI is, what it does for workspace designers and authorized users, what it needs, and what it is not for.
- [What ALive AI sends to the AI provider](what-alive-ai-sends.md): what a request contains and never contains, how values are hidden, when pictures are sent, and where data is stored.
- [Set up ALive AI](set-up-alive-ai.md): step-by-step setup on the ALive AI Setup page, from the Copilot capability to a successful connection test, and the tables the assistant designs with.
- [The provider notice](provider-notice.md): what the provider notice says, when it appears, and how an administrator agrees or withdraws.

## AI providers

- [AI providers](providers.md): the supported providers, what each needs, and the columns and actions of the Providers list.
- [Use Anthropic with ALive AI](provider-anthropic.md)
- [Use OpenAI with ALive AI](provider-openai.md)
- [Use Azure OpenAI with ALive AI](provider-azure-openai.md)
- [Use Google Gemini with ALive AI](provider-gemini.md)
- [Use Mistral with ALive AI](provider-mistral.md)
- [Use an OpenAI-compatible service or your own model](provider-openai-compatible.md)

## Administration

- [Usage caps and the request log](caps-and-request-log.md): limit monthly requests and tokens, read the ALive AI Requests log, and set its retention.
- [ALive AI permissions](permissions.md): which permission sets administrators, workspace designers, and users who ask for suggested views or ask questions need.

## Use the assistant

- [Describe a workspace](describe-a-workspace.md): have ALive AI design a new workspace in the Workspace Studio, from your words or from pictures of a sample, and what to check before saving.
- [Improve or explain a workspace](improve-or-explain-a-workspace.md): have ALive AI improve the open workspace, or explain what it shows.
- [Write, fix or explain a script](script-assistant.md): use ALive AI in the code editor, and how a script's values are hidden.
- [Suggest views](suggest-views.md): get list, pivot, chart, KPI and slicer views (arranged in panes) of a dataset proposed in the workspace viewer.
- [Ask a question](ask-a-question.md): ask about the loaded data in the workspace viewer and get one filtered view, with the names you type hidden.

## Troubleshooting

- [Troubleshoot ALive AI setup](troubleshoot-setup.md): messages when the setup stops a request or a setup change is refused.
- [Troubleshoot AI provider errors](troubleshoot-provider-errors.md): messages when the provider can't be reached or refuses a request.
- [Troubleshoot the assistant](troubleshoot-assistant.md): why the assistant's actions might not show, and the messages that can come before a result.
- [Troubleshoot unfinished AI answers](troubleshoot-unfinished-answers.md): what to do when the model gives no result, is cut off, runs out of requests, or can't correct its design.
