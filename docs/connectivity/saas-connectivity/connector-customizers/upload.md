---
id: connectivity-customizers-uploading
title: Build and Upload into SailPoint Identity Security
pagination_label: Build and Upload
sidebar_label: Build and Upload
sidebar_position: 5
sidebar_class_name: saasConnectivity
keywords: ['connectivity', 'connectors', customizers]
description: Build and upload connectivity customizers.
slug: /connectivity/saas-connectivity/customizers/upload
tags: ['Connectivity']
---

<a id="building-and-uploading-to-identity-security-cloud" class="legacy-anchor"></a>

# Building and uploading to SailPoint Identity Security

### Initial requirements

Before you can upload a connector customizer, you must issue the create command to create an empty connector customizer:

```bash
sail conn customizers create my-connector-customizer
```

This will return the customizer ID.

```bash
+--------------------------------------+-------------------------+---------+
|                  ID                  |          NAME           | VERSION |
+--------------------------------------+-------------------------+---------+
| 7b968fab-0f40-49f0-b13b-8bf529fc0b82 | my-connector-customizer |         |
+--------------------------------------+-------------------------+---------+
```

### Build the customizer

Building a connector customizer is similar to building a SaaS Connector. Execute this command:

```bash
npm run pack-zip
```

After the build is complete, you will see a message like this:

```bash
> my-connector-customizer@0.1.0 pack-zip
> spcx package

Connector zip file created under dist folder: my-connector-customizer-0.1.0.zip
```

<a id="upload-to-identity-security-cloud" class="legacy-anchor"></a>

### Upload to SailPoint Identity Security

To upload the customizer to SailPoint Identity Security, use the upload command:

```bash
sail conn customizers upload -c 7b968fab-0f40-49f0-b13b-8bf529fc0b82 -f .\dist\my-connector-customizer-0.1.0.zip
```

Now the customizer is ready to be used!

:::info Rate limit

Uploading a connector customizer version is rate-limited to **5 requests per 20 minutes** per tenant. Exceeding this limit returns an HTTP `429 Too Many Requests` response.

:::
