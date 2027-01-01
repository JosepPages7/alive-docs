---
title: Privacy statement
description: How ALive Analysis, ALive AI and this website handle data.
permalink: /privacy/
lang: en
---

# Privacy statement

Last updated: 1 January 2027 · [Español](../es/privacy/)

This statement covers ALive Analysis and ALive AI, two apps for Microsoft Dynamics 365 Business Central published by Pages'7, and this website.

## In short

- ALive Analysis sends none of your business data anywhere. Pages'7 never sees it.
- ALive AI, an optional separate app, sends metadata to the AI provider your administrator chooses, with your company's own key. If your administrator allows it, users can also send pictures they attach. Pages'7 receives none of it.
- This website sets no cookies, runs no analytics and has no forms.

## ALive Analysis

- It runs inside your Business Central environment. Workspaces, saved filter values and snapshots are stored in Business Central tables in your own tenant. Pages'7 has no access to them.
- It makes no outbound calls of its own: no connection to Pages'7 or to any other server.
- Exports to Excel or CSV are made in the user's browser and stay with that user. They are available only to users who have Business Central's own export permission.
- Usage and error signals: the app records counts, durations and fixed categories (for example, how many datasets a run had and how long it took) through Business Central's telemetry. They never contain a record value, a filter, a name or an error text. They go to your environment's telemetry if your administrator has set it up, and may also go to Pages'7's Azure Application Insights resource, together with the technical identifiers that Business Central adds to every app signal, such as the tenant and the environment. Pages'7 uses them only to understand how the app is used and to fix errors.

## ALive AI (optional)

- ALive AI is a separate app. Without it, no AI service is ever contacted.
- When a user asks the assistant for something, ALive AI sends a request to the provider your administrator has set up (Anthropic, Azure OpenAI, Google Gemini, Mistral, OpenAI or an endpoint compatible with its API), using your company's own key. The provider processes the request under its own terms and privacy statement.
- A request holds metadata: table and field definitions, workspace definitions, scripts, and the text the user types. It never holds a row that a query, report or script returns. Values inside an existing workspace or script are replaced by placeholders before anything is sent, unless the user chooses to send a script as written. Because the text the user types is sent as written, it should not include personal data. In a question about the data of a workspace, names that the app recognizes in the loaded data are replaced by placeholders first. Anything else is sent as written, including misspelled names and names that are also everyday words or part of a column or dataset title.
- Pictures are off by default. If your administrator allows them, users can attach pictures of a sample (such as a screenshot of a report) to describe a workspace. A picture is sent as it is, with any business or personal data it shows, and the user is told so each time before it is sent. ALive AI leaves out what a camera stores in the file, such as the place, and does not keep the picture in Business Central. The description that the provider returns is text, and it is logged like any other answer.
- Every request is logged in your Business Central (when, who, which provider, and what was sent and received), so your administrator can read it. In place of a picture, the log has only its size. Log entries are deleted after the retention period your administrator sets (90 days by default).
- The provider key is stored encrypted in Business Central's isolated storage. It is never written to a log or shown again.
- Pages'7 receives no request, response or key.

## Getting the apps

When the apps are offered on Microsoft AppSource, Microsoft handles the purchase, the billing and the trials under the [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement). Microsoft may share with Pages'7 the contact details that a customer provides when getting an app.

## This website

- It is hosted on GitHub Pages. GitHub may log technical data, such as IP addresses, to run and secure the service ([GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)).
- It sets no cookies and has no analytics, no tracking, no third-party scripts or fonts, and no forms.

## Changes

This page changes when what the apps do with data changes. The date at the top shows the latest version.

## Contact

Pages'7 · [github.com/JosepPages7](https://github.com/JosepPages7)
