---
id: ui-plugins
title: UI Plugins
pagination_label: UI Plugins
sidebar_label: UI Plugins
sidebar_position: 1
sidebar_class_name: uiPlugins
keywords: ['ui', 'plugins', 'ui-plugins', 'extensibility', 'micro-frontend']
description: Build and deploy custom user interface extensions for SailPoint Identity Security.
slug: /ui-plugins
tags: ['ui-plugins']
---

## Overview

UI Plugins let you extend the SailPoint Identity Security user interface with your own custom web applications. Rather than building a separate app that lives outside the platform, a UI plugin is a micro-frontend that SailPoint Identity Security loads directly into designated **slots** in its UI — so your custom experience runs there, using the tenant's session and honoring its security model.

A UI plugin is built with a standard web framework (the SailPoint starter template uses [Angular](https://angular.dev/)), compiled to static assets, and deployed to your tenant with the [SailPoint CLI](/docs/tools/cli). Once deployed, the plugin's assets are hosted immutably behind a CDN and rendered by SailPoint Identity Security's plugin renderer (`sp-renderer`) in the slot the plugin declares.

```mdx-code-block
import DocCardList from '@theme/DocCardList';
import {useCurrentSidebarCategory} from '@docusaurus/theme-common';

<DocCardList items={useCurrentSidebarCategory().items}/>
```

## Key concepts

- **Plugin workspace** — a local project scaffolded by `sail ui-plugins init`. It contains your framework application plus a `sp-ui-plugin.json` manifest that describes the plugin to SailPoint Identity Security.
- **Plugin instance** — the registration of your plugin in a tenant, created with `sail ui-plugins create`. Each instance has a tenant-unique **alias** and a generated **plugin instance ID** (a UUID).
- **Alias** — the tenant-unique, human-readable key for a plugin (for example, `access-request-plugin`). The alias is the deterministic lookup key the CLI uses to deploy to whichever tenant you are currently authenticated against, so the same commands can target staging and production without tracking environment-specific IDs.
- **Slot** — a designated extension point in the SailPoint Identity Security UI that a plugin occupies. Plugins use the `full-page` slot, which renders the plugin as its own page. A plugin declares its slots in its [manifest](/docs/ui-plugins/manifest#slots).
- **Manifest** — the `sp-ui-plugin.json` file in the workspace. It describes the plugin and declares the [security policies](/docs/ui-plugins/manifest#security-policies) it needs.
- **Asset bundle** — a set of compiled assets uploaded to a plugin instance with `sail ui-plugins upload`. A new bundle is held for approval. After an authorized approver approves it, it becomes the instance's active deployment. See [UI plugin approvals](/docs/ui-plugins/approvals).
- **Local dev link** — a per-developer override, created with `sail ui-plugins link`, that tells SailPoint Identity Security to load your locally running dev server instead of the deployed assets. It affects only your own session.

## Development workflow

At a high level, building and deploying a UI plugin follows this lifecycle:

```bash
sail ui-plugins init      # Scaffold the plugin workspace
npm install               # Install the project dependencies
sail ui-plugins create    # Register the plugin instance in your tenant
npm run start             # Start the local dev server on port 4200
sail ui-plugins link      # Tell SailPoint Identity Security to load your local code
# Develop and iterate on your plugin here
npm run build             # Compile the assets
sail ui-plugins upload    # Submit the asset bundle for approval
# Approve the bundle in Approvals > UI Plugins
```

The [Create a plugin instance](/docs/ui-plugins/create-a-plugin-instance) walkthrough steps through this workflow end to end.

## Discuss

The most valuable resource for SailPoint Identity Security developers is the SailPoint Developer Community itself, where users and experts all over the world come together to ask questions and provide solutions.

To learn more about SailPoint Identity Security extensibility and discuss it with SailPoint Developer Community members, go to the [SailPoint Developer Community Forum](https://developer.sailpoint.com/discuss/c/isc/6).
