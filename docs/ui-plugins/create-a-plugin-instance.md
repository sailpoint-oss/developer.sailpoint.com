---
id: ui-plugins-create-a-plugin-instance
title: Create a Plugin Instance
pagination_label: Create a Plugin Instance
sidebar_label: Create a Plugin Instance
sidebar_position: 2
sidebar_class_name: uiPluginsCreate
keywords: ['ui', 'plugins', 'ui-plugins', 'create', 'init', 'link', 'upload', 'cors', 'chrome', 'troubleshooting', 'navbar', 'nav bar']
description: Scaffold, register, develop, deploy, and add your first UI plugin to the nav bar with the SailPoint CLI.
slug: /ui-plugins/create-a-plugin-instance
tags: ['ui-plugins']
---

This walkthrough takes you from an empty directory to a UI plugin running in your SailPoint Identity Security tenant. You will scaffold a workspace, register a plugin instance, load your locally running code inside SailPoint Identity Security, deploy compiled assets, approve the upload, and add the plugin to the nav bar.

## Step 1: Scaffold a workspace with `init`

Run `init` to scaffold a new Angular plugin workspace from the SailPoint UI plugin templates. The command prompts for a display name and a tenant-unique alias (the alias defaults to a slug of the name), validates the alias against your tenant, then extracts the starter template into a new directory named after the alias.

```bash
sail ui-plugins init
```

```text
Plugin Name: test-plugin
Plugin Alias [test-plugin]:
2026/07/23 10:52:23 INFO Fetching template from GitHub owner=sailpoint-oss repo=ui-plugin-templates
2026/07/23 10:52:25 INFO Extracting subtree subdir=angular/starter dest=test-plugin
2026/07/23 10:52:25 INFO Subtree extracted. dest=test-plugin

Created plugin workspace "test-plugin".

Next steps:
  cd test-plugin
  npm install
  sail ui-plugins create
```

You can also run `init` without prompts by passing the name as a positional argument (and, optionally, an explicit alias):

```bash
sail ui-plugins init "test plugin" --alias test-plugin
```

:::tip Alias validation

`init` checks your alias against the tenant immediately. If the alias is already in use or invalid, the command tells you why and (in interactive mode) prompts you to pick a different one. Getting this right up front means `create` will not be rejected for a conflicting alias later.

:::

### What `init` created

The scaffold is a standard Angular workspace personalized with your alias and name. The important file for UI plugins is the workspace manifest, `sp-ui-plugin.json`:

```json
{
    "version": 1,
    "manifest": {
        "alias": "test-plugin",
        "name": { "en": "test-plugin" },
        "description": { "en": "test-plugin" },
        "apiScopes": ["sp:scopes:all"],
        "contentSecurityPolicies": {},
        "permissionPolicy": {},
        "iframeAllow": {},
        "slots": [{ "slotId": "full-page" }]
    },
    "build": {
        "outDir": "./dist/test-plugin/browser",
        "port": 4200
    }
}
```

- The `manifest` section is the payload sent to SailPoint Identity Security when you register the plugin. It declares the `alias`, localized `name` and `description`, the API scopes the plugin needs, the [security policies](/docs/ui-plugins/manifest#security-policies) that control which browser capabilities the plugin can use, and the `slots` the plugin occupies.
- The `build` section is local CLI configuration. `outDir` tells `upload` where the compiled assets live and stays on your machine. `port` is the dev server port that `link` sends so SailPoint Identity Security can load your local code.

For every field and its allowed values, see the [plugin manifest reference](/docs/ui-plugins/manifest).

You can validate the manifest's structure at any time without touching the backend:

```bash
sail ui-plugins validate-manifest
```

## Step 2: Install dependencies

Move into the new workspace and install its dependencies:

```bash
cd test-plugin
npm install
```

## Step 3: Register the plugin instance with `create`

`create` reads `sp-ui-plugin.json`, validates it locally, and sends the `manifest` section to your tenant to register a **plugin instance**. On success it prints the generated plugin instance ID and the alias.

```bash
sail ui-plugins create
```

```text
Created plugin instance 033b32b5-280f-4d78-a856-05c2a34d15d1 (alias: test-plugin)
```

The plugin instance ID (a UUID) is the permanent identifier for this registration in the tenant. The alias remains your friendly, tenant-unique handle for it.

:::info Preview the payload first

Use `--dry-run` to validate the manifest, apply any visibility overrides, and print the exact payload that would be sent — without creating anything. It also performs a read-only alias availability check when possible:

```bash
sail ui-plugins create --dry-run
```

You can also restrict who can see the plugin. `--private` limits it to your own identity on every slot, and `--restrict-to-users <guid,guid>` limits it to specific users. These are useful while a plugin is still in development.

:::

## Step 4: Start the local dev server

To develop against SailPoint Identity Security, you need your plugin running locally. In a **separate terminal**, start the Angular dev server from the workspace directory:

```bash
npm run start
```

This serves your plugin on port `4200` (the `build.port` value in the manifest) and keeps rebuilding as you edit. Leave it running.

:::caution

`link` (the next step) does not start your dev server for you — it only tells SailPoint Identity Security where to find it. The dev server must already be running on the port you link, or SailPoint Identity Security will have nothing to load.

:::

<a id="step-5-load-your-local-code-in-isc-with-link" class="legacy-anchor"></a>

## Step 5: Load your local code in SailPoint Identity Security with `link`

`link` registers your running dev server with the plugin instance as a **per-developer override**. It binds your dev server port to your own identity, so SailPoint Identity Security loads your local code only for you — it does not affect the deployed plugin or other developers.

```bash
sail ui-plugins link
```

```text
Plugin test-plugin linked to port 4200
To load your local plugin in SailPoint Identity Security navigate to:
https://<tenant>/ui/plugin/033b32b5-280f-4d78-a856-05c2a34d15d1?spPluginDev=test-plugin
```

Open the printed URL in your browser. SailPoint Identity Security's plugin renderer verifies the override and, if you are authorized, loads your local code live in the tenant with a **Local Dev** badge. Because your dev server is still running, changes you make locally appear when you refresh.

![The starter plugin loaded inside SailPoint Identity Security with the Local Dev badge](./img/link-local-dev-badge.png)

:::caution Can't reach your local plugin server?

If SailPoint Identity Security shows a "Can't reach your local plugin server" page, your dev server either isn't running or is serving over a self-signed certificate your browser hasn't accepted yet.

![The SailPoint Identity Security error shown when the local plugin server can't be reached](./img/link-cant-reach-local-server.png)

Make sure `npm run start` is running, then open the dev server address (for example, `https://localhost:4200`) in a new browser tab and accept the certificate warning — the browser will flag it as **Not Secure**, which is expected for local development.

![Accepting the self-signed certificate warning for the local dev server](./img/link-accept-self-signed-cert.png)

Once the certificate is accepted, return to the SailPoint Identity Security tab and select **Retry**.

If SailPoint Identity Security still cannot load your plugin, read the next note about the Chrome local network permission.

:::

:::caution Chrome blocked the local network

Chrome can block SailPoint Identity Security from reaching `localhost` even when your dev server runs and you already accepted the certificate. The browser console shows an error like this one:

```text
Access to fetch at 'https://localhost:4200/' from origin 'https://<tenant>.identitynow.com' has been blocked by CORS policy: Permission was denied for this request to access the `loopback` address space.
```

Chrome asks for permission the first time a page connects to the local network. If you deny that prompt, Chrome blocks every later request to `localhost` and remembers the decision for several weeks. To allow the connection again:

1. Open `chrome://settings/content/all`.
2. Search for your tenant domain, for example `identitynow.com`, then select it.
3. Set **Local Network** to **Allow**.
4. Set **Apps on Device** to **Allow**.
5. Reload the SailPoint Identity Security plugin page.

Other browsers can apply similar restrictions to loopback addresses. If your browser is not Chrome, look for a local network or private network permission for your tenant domain.

:::

The port is resolved in this order: the `--port` flag, then `build.port` from the manifest, then the default (`4200`). To point SailPoint Identity Security at a different port, pass `--port`:

```bash
sail ui-plugins link --port 4300
```

When you are done developing locally, remove the override so SailPoint Identity Security goes back to serving the deployed plugin:

```bash
sail ui-plugins unlink
```

```text
Removed the local dev link for plugin "test-plugin"
```

Unlinking is idempotent — it is safe to run whether or not a link currently exists.

## Step 6: Build and deploy with `upload`

When you are ready to deploy, compile the plugin with its native tooling, then upload the result. `upload` is a deploy step, not a build step — it uploads whatever is already in the build output directory and never runs your framework's build for you.

First, build the assets:

```bash
npm run build
```

```text
Output location: .../test-plugin/dist/test-plugin
```

Then upload the compiled assets. The command reads `build.outDir` from the manifest to find them:

```bash
sail ui-plugins upload
```

```text
Uploaded 5 asset(s) to plugin "test-plugin" (bundle 88610c07-b1fe-42d8-98c5-01703efd7cf7)
The plugin can be viewed at:
https://<tenant>/ui/plugin/033b32b5-280f-4d78-a856-05c2a34d15d1
```

<!-- REVIEW TBD: replace this sample output when the CLI messaging for quarantined bundles ships. -->

The upload returns `202 Accepted`. SailPoint Identity Security holds the bundle in quarantine (a pending state) until an authorized approver approves it. Continue to [Step 7](#step-7-approve-the-upload) to approve the bundle.

After approval, the uploaded assets become the plugin instance's **active asset bundle**, hosted immutably behind the CDN. Open the printed URL to see the deployed plugin — note that it renders without the **Local Dev** badge, because SailPoint Identity Security is now serving the uploaded assets rather than your local dev server.

![The deployed plugin rendered in SailPoint Identity Security, served from the uploaded asset bundle](./img/upload-deployed-plugin.png)

:::caution Build before you upload

If you run `upload` before building, the CLI fails fast because the output directory does not exist:

```text
Error: output directory ./dist/test-plugin/browser does not exist
```

Run `npm run build` first, then upload.

:::

:::info Bundle limits

Each file in the bundle can be up to 10 MB, and the whole bundle up to 100 MB across at most 1,000 files. Every file must have a supported extension. See [Limits and supported files](/docs/ui-plugins/limits) for the full list and for help with upload errors.

:::

:::tip Write once, deploy anywhere

The workspace `alias` is the deterministic lookup key for the plugin instance, so `upload` deploys to whichever tenant your CLI is currently authenticated against. Run it while authenticated to staging to update the staging instance, then switch your CLI environment to production and run the identical command to update production — no environment-specific plugin IDs to track. Each tenant approves its own uploads.

:::

## Step 7: Approve the upload

A new bundle does not take effect until an authorized approver approves it. By default, you can approve your own upload.

1. In your tenant, open **Approvals** and select the **UI Plugins** tab.
2. Open the request for `test-plugin` and review the details.
3. Approve the request.
4. If your tenant uses SSO, sign in with your identity provider.
5. Enter your one-time code (TOTP). If you have no TOTP authenticator, SailPoint Identity Security prompts you to register one.

After approval, the bundle becomes the active asset bundle. Your TOTP verification stays active for 15 minutes.

If your administrator turned off self-approval, an Org Admin or a user with the `privileged-action-approver` capability must approve the upload. If nobody approves or rejects the bundle within 30 days, it expires and is deleted. For details, see [UI plugin approvals](/docs/ui-plugins/approvals).

<a id="step-7-add-the-plugin-to-the-nav-bar" class="legacy-anchor"></a>

## Step 8: Add the plugin to the nav bar

After you upload the plugin, users can open it only from its URL. A nav bar item gives the plugin a permanent place in SailPoint Identity Security, next to the standard menus.

1. In your tenant, go to **Admin → Global → System Settings → Customize Navbar**.
2. Open **Custom Item**, and select the **Enabled** checkbox.
3. For **Language**, keep **English**. You can enter additional languages if desired. For **Label**, enter the name of the top menu, for example `Test Plugin`.
4. Click **Add sub menu item**.

   ![The Custom Nav Item page, with a label and the Add sub menu item button](./img/navbar-add-sub-menu-item.png)

5. In the dialog, enter the name of the item inside the menu as the **Label**, for example `Test Plugin Page`.
6. For **Destination**, select **Plugin**. Then select `test-plugin` in the **Plugin** list.
7. Leave **Required Capabilities** empty to show the item to every user. To show the item to only one audience, select a capability.
8. Click **Done**.

   ![The Add sub menu item dialog, with the plugin destination selected](./img/navbar-plugin-destination.png)

9. Click **Save**.

Refresh your tenant. The nav bar shows the **Test Plugin** menu, and the menu contains **Test Plugin Page**. Click the item to open your plugin inside SailPoint Identity Security.

## Manage your plugins

List every plugin instance registered in the current tenant:

```bash
sail ui-plugins list
```

Delete a plugin instance by alias or plugin ID (you are prompted to confirm):

```bash
sail ui-plugins delete test-plugin
```

## Next steps

- Learn who can approve uploads and how to configure approvers in [UI plugin approvals](/docs/ui-plugins/approvals).
- Explore every command and its flags in the [CLI command reference](/docs/ui-plugins/cli-command-reference).
- Review every field of the [`sp-ui-plugin.json` manifest](/docs/ui-plugins/manifest), including its security policies.
- Check the [limits and supported file types](/docs/ui-plugins/limits) for plugins.
