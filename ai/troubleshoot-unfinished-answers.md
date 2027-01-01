---
title: Troubleshoot unfinished AI answers
description: What to do when the AI model of ALive AI answers without a result, is cut off, runs out of requests, or can't correct its design.
---

# Troubleshoot unfinished AI answers

When the AI model stops without finishing a workspace, script, views, or explanation, the dialog keeps its previous result. The requests the run sent stay in the request log and count toward the monthly caps. In the messages below, `<n>` is a number of requests or attempts.

**Ask a question** shows the same messages as **Suggest views**, under the question. It has no **Regenerate**: ask again in other words.

## The model answered without a result

| Message | Cause and fix |
|---|---|
| The AI model answered without a workspace: followed by the model's answer | The model ended without a design and says why. Often no table the assistant can use holds the data (payroll, a module that isn't installed), or the description is unclear. Ask your administrator to add the table to **Tables for New Designs**, name the tables and fields, or design that part by hand. |
| The AI model answered without a workspace. Try again, or describe the analysis in other words. | The model ended without a design and without saying why. Name the tables and fields, or design that part by hand. |
| The AI model answered without a script. Try again, or say it in other words. | Describe the script more precisely and choose **Regenerate**. |
| The AI model answered without views. Try again, or say it in other words. | Choose **Regenerate**, or say what the views should show. |
| The AI model gave no explanation. Try again. | Choose **Regenerate**. |
| The AI model gave no description of the pictures. Try again. | The pictures stay attached. Choose **Describe the attached pictures** again, or attach clearer ones. |

## The answer was cut off

| Message | Cause and fix |
|---|---|
| The AI model's answer was cut off at its output token limit. Raise Max Output Tokens of the provider on the ALive AI Setup page, or ask for a smaller workspace. | Raise **Max Output Tokens** of the provider in the **Providers** list, or ask for less. The script and views dialogs show the same message without "or ask for a smaller workspace". When you describe pictures, it ends with "or attach fewer pictures". |

With the Azure OpenAI provider, Business Central's AI module detects truncated tool-call arguments and triggers this message, but it can't detect cut-off plain-text answers. If plain-text results look incomplete, raise **Max Output Tokens** or set it to 0.

## The model ran out of requests

| Message | Cause and fix |
|---|---|
| The AI model did not finish the workspace in `<n>` requests. Try again, or describe a smaller analysis. | The conversation reached its limit of 20 requests. Ask for fewer datasets, or split the analysis. |
| The AI model did not finish the script in `<n>` requests. Try again. | The limit is 20 requests. Choose **Regenerate**, or describe a simpler script. |
| The AI model did not finish the views in `<n>` requests. Try again. | The limit is 10 requests. Choose **Regenerate**. |

## The model couldn't correct its design

Every proposal is checked before you see it. When a check fails three times, the assistant stops and quotes the last check.

| Message | Cause and fix |
|---|---|
| The AI model could not correct its workspace after `<n>` attempts. The last check said: … | Read the last check, then describe the analysis differently or design that part by hand. |
| The AI model could not make the script compile after `<n>` attempts. The last compile said: … | Read the compile error. Describe the script differently, or fix it by hand. |
| The AI model could not suggest valid views after `<n>` attempts. The last check said: … | Choose **Regenerate**, or say what the views should show. |

## If these messages come often

The model may be too small for the task. Small models often fail or design poorly. Try a stronger model in the **Providers** list of the **ALive AI Setup** page.

## Related information

- [Troubleshoot the assistant](troubleshoot-assistant.md)
- [AI providers](providers.md)
