---
id: postman-collections
title: Postman Collections
pagination_label: Postman Collections
sidebar_label: Postman Collections
sidebar_position: 7
sidebar_class_name: postmanCollections
keywords: ['postman']
description: Run SailPoint Identity Security APIs in Postman.
tags: ['postman']
---

import CMSLinkComponent from '@site/src/components/PostmanLink';
import ApiLabelGate from '@site/src/components/ApiFilters/ApiLabelGate';

[Postman](https://www.postman.com/) is a platform you can use to design, build, test, and iterate your APIs. Postman users and teams can create public workspaces they can use to make it easy to access their API collections and environments and get started. SailPoint maintains a [public workspace for the SailPoint Identity Security API collections](https://www.postman.com/sailpoint/workspace/identitynow). You can use this workspace to access all the SailPoint Identity Security API collections and stay up to date.

## Run in Postman

The following table lists the available SailPoint Identity Security API collections. To import a collection into your workspace, select the 'Run in Postman' button for your desired collection. Doing so forks the collection into your workspace.

{/* This table is JSX, not Markdown, so that ApiLabelGate can hide a row.
    Wrap the row of a collection for one API label in ApiLabelGate. If the
    endpoints of the label are restricted to Discourse groups in the spec,
    only the members of those groups see the row. */}

<table>
  <thead>
    <tr>
      <th>API</th>
      <th>Postman Collection</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>SailPoint Identity Security API</td>
      <td><CMSLinkComponent source="iscCollectionUrl"></CMSLinkComponent></td>
    </tr>
    <ApiLabelGate label="SAF">
      <tr>
        <td>SailPoint Agentic Fabric API</td>
        <td><CMSLinkComponent source="safCollectionUrl"></CMSLinkComponent></td>
      </tr>
    </ApiLabelGate>
    <tr>
      <td>NERM API</td>
      <td><CMSLinkComponent source="nermCollectionUrl"></CMSLinkComponent></td>
    </tr>
    <tr>
      <td>NERM 2025 API</td>
      <td><CMSLinkComponent source="nerm-v2025CollectionUrl"></CMSLinkComponent></td>
    </tr>
    <tr>
      <td>SaaS Connectivity</td>
      <td><a href="https://god.gw.postman.com/run-collection/23226990-a0b5c429-d8dd-4fe2-a4a2-eb7ff85322ef?action=collection%2Ffork&collection-url=entityId%3D23226990-a0b5c429-d8dd-4fe2-a4a2-eb7ff85322ef%26entityType%3Dcollection%26workspaceId%3D80af54be-a333-4712-af5e-41aa9eccbdd0"><img src="/img/button.svg" alt="Run in Postman" /></a></td>
    </tr>
  </tbody>
</table>

You can also fork a collection by selecting the ellipses to the right of the collection and selecting 'Create a fork.'

## Update your collections

SailPoint is often making improvements to the SailPoint Identity Security API collections. In order to get the latest updates to the Postman collection, you will need to visit the [sailpoint workspace](https://www.postman.com/sailpoint/workspace/identitynow) or click the "Run in Postman" button for the desired collection above. This will create a new fork in your Postman workspace while leaving your previous forks as-is.

## Configure your environment

The SailPoint workspace provides an environment, a set of variables you can use in your requests, that you can fork and pull changes from to stay up to date the same way you can with collections. To import the environment into your workspace, select 'Run in Postman'.

| Environment | |
| --- | --- |
| SailPoint Identity Security Environment | [![Run in Postman](./img/button.svg)](https://www.postman.com/sailpoint/workspace/identitynow/environment/23226990-ed571d4f-37a3-4a2c-9105-5d8d8cce1d20/fork) |

To send API requests in Postman, you must authenticate to the APIs. To authenticate to the APIs, you must specify these variables in your Postman environment:

| Environment Variable | Required | Description |
| --- | --- | --- |
| tenant | Yes | Your SailPoint Identity Security tenant, typically your company's name |
| clientId | Yes | The client ID for the API client or personal access token |
| clientSecret | Yes | The client secret for the API client or personal access token |
| domain | No | This optional field is only necessary for those who have a domain in their API URL that isn't "identitynow". |

:::caution

Don't specify your baseUrl in your environment variables. When you fork an API collection, the baseUrl is automatically set as `https://{{tenant}}.api.{{domain}}.com`. Setting your baseURl in your environment variables may interfere with this process.

:::

Once you have configured your environment, you can start using Postman with all the endpoints provided in the collections.

:::tip

Anything you want to change about the Postman collection? We love feedback! Discuss the Postman collection [here](https://developer.sailpoint.com/discuss/t/official-identitynow-postman-workspace/6153).

:::

## Deprecated collections

The following collections are no longer actively maintained. They are provided here for reference, but we recommend migrating to the **SailPoint Identity Security API** collection above.

| API | Postman Collection |
| --- | --- |
| V2026 API | <CMSLinkComponent source="v2026CollectionUrl"></CMSLinkComponent> |
| V2025 API | <CMSLinkComponent source="v2025CollectionUrl"></CMSLinkComponent> |
| V2024 API | <CMSLinkComponent source="v2024CollectionUrl"></CMSLinkComponent> |
| V3 API | <CMSLinkComponent source="v3CollectionUrl"></CMSLinkComponent> |
| Beta API | <CMSLinkComponent source="betaCollectionUrl"></CMSLinkComponent> |
