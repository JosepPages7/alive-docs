---
title: Use Azure OpenAI with ALive AI
description: How to set up the Azure OpenAI provider in ALive AI with your own Azure OpenAI resource, and what differs from the other providers.
---

# Use Azure OpenAI with ALive AI

The **Azure OpenAI** provider sends ALive AI's requests to your own Azure OpenAI resource, through Business Central's Azure OpenAI module.

## What you need

- An Azure OpenAI resource, a deployment of a model that supports tool calling, and the resource's key.
- The **ALV AI Admin** permission set in Business Central.

## Set up the Azure OpenAI provider

1. Open the **ALive AI Setup** page.
2. In the **Providers** list, on the **Azure OpenAI** row, fill in the values. There are no defaults.

   | Column | What to enter |
   |---|---|
   | **Endpoint** | The address of your resource, `https://RESOURCE.openai.azure.com`. Don't enter its `/openai/v1` address here. |
   | **Model** | The name of your deployment, as you named it in Azure. |
   | **Max Output Tokens** | Keep 0 for a reasoning model deployment: Business Central's module sends the limit in a form that reasoning models refuse. |

3. Choose **Set Key** and enter the key of your Azure OpenAI resource.
4. In the **Provider** field, choose **Azure OpenAI**.
5. Turn on **Enabled**, read the provider notice, and choose **Agree**.
6. Choose **Test Connection**.

## What differs from the other providers

- Business Central itself sends the request, through its Azure OpenAI module, under the **ALive Workspace Assistant** capability. If the module refuses the request, its message is shown as the error.
- Azure OpenAI doesn't return token counts to the module, so the tokens in the request log, **Tokens This Month** and the token cap are estimates.
- The module detects and reports truncated tool-call arguments, but it can't detect plain-text answers cut off at the output token limit. If plain-text answers look incomplete, set **Max Output Tokens** to 0 or raise it.
- It takes no [pictures of a sample](describe-a-workspace.md#start-from-pictures-of-a-sample): Business Central's module accepts files from Microsoft's own apps only.
- The notice links to Microsoft's page on data, privacy and security for Azure OpenAI (`https://learn.microsoft.com/legal/cognitive-services/openai/data-privacy`).

## Azure OpenAI endpoints must use this provider

ALive AI accepts `*.openai.azure.com` endpoints **only** on the **Azure OpenAI** row, so requests always go through Business Central's AI module and honor your environment's Copilot data movement setting. Entering a `*.openai.azure.com` address on an OpenAI or OpenAI-compatible row is refused. (Azure AI Foundry endpoints under `*.cognitiveservices.azure.com` or `*.services.ai.azure.com` can be configured on an [OpenAI-compatible](provider-openai-compatible.md) row.)

## Related information

- [AI providers](providers.md)
- [Troubleshoot AI provider errors](troubleshoot-provider-errors.md)
