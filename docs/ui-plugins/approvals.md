---
id: ui-plugins-approvals
title: UI Plugin Approvals
pagination_label: UI Plugin Approvals
sidebar_label: UI Plugin Approvals
sidebar_position: 3
sidebar_class_name: uiPluginsApprovals
keywords: ['ui', 'plugins', 'ui-plugins', 'approvals', 'upload', 'asset bundle', 'totp', 'quarantine']
description: Understand how UI plugin uploads are held for approval, who can approve them, and how to approve a bundle.
slug: /ui-plugins/approvals
tags: ['ui-plugins']
---

<!-- REVIEW: This page is new. Items marked TBD are unsettled and must be confirmed before publishing. -->

UI plugins run custom code in your SailPoint Identity Security tenant. For this reason, a new asset bundle does not take effect when you upload it. An authorized approver must approve the bundle first and confirm with a one-time code (TOTP).

Connector rules use the same approval flow. <!-- REVIEW: link to the connector rule approval docs after that PR merges. -->

## How it works

1. **Upload:** You upload a bundle with `sail ui-plugins upload`. The CLI returns a `202 Accepted` response. SailPoint Identity Security holds the bundle in quarantine (a pending state). The bundle does not take effect yet.
2. **Approval:** An authorized approver approves or rejects the bundle in **Approvals**, on the **UI Plugins** tab.
3. **Authentication:** The approver confirms the decision with a TOTP code. This step applies also to a requester who approves their own upload.
4. **Active:** After approval, the bundle becomes the active asset bundle of the plugin instance.

A bundle that is not approved or rejected within 30 days expires and is deleted.

Plugins that are already active continue to run. While a bundle is pending, the plugin instance continues to serve its current active bundle. <!-- REVIEW TBD: confirm that the previous active bundle keeps serving while a new bundle is pending. -->

## One pending bundle per plugin

A plugin instance can have only one pending bundle at a time. If you upload again while a bundle is pending, the CLI returns this error:

```text
A bundle is already pending approval for this plugin. Approve or reject it before uploading another.
```

Approve or reject the pending bundle, then upload again.

## Who can approve

To configure approvers for UI plugins, go to **Admin > Global > System Settings > Tenant Settings > Feature Settings > Approval Settings** and select the **UI Plugins** tab.

- **Self-approval (default):** The requester approves their own upload. This setting is the `REQUESTER` approver type. The requester must still confirm with TOTP.
- **Configured approvers:** If you turn off self-approval, select approvers from Org Admins and from users with the `privileged-action-approver` capability (Privileged Action Approver). Org Admins can grant this capability to other users.

UI plugins and connector rules have separate approval settings. You can use different approvers for each.

SailPoint Identity Security assigns the approvers to a request at upload time. If you change the approver settings later, pending requests keep their original approvers. Only new uploads get the new approvers.

<!-- REVIEW TBD: confirm whether users with the privileged-action-approver capability must also be Org Admins to approve (open question on the PR). -->

## TOTP and time-bound access

Each approver needs a registered TOTP authenticator. You can register a TOTP authenticator only when you sign in. If you try to approve without a registered authenticator, an error message tells you to sign out. Sign in again, and register a TOTP authenticator when SailPoint Identity Security prompts you.

After you authenticate with TOTP, the verification stays active for 15 minutes. After 15 minutes, you must authenticate again. This time limit applies to requesters and approvers.

## Approve or reject a bundle

1. Open **Approvals** and select the **UI Plugins** tab.
2. Find the request and open its details to see what is changing.
3. Optional: Add a comment. If you reject a bundle, add a comment that tells the requester what to fix.
4. Select approve or reject.
5. Enter your TOTP code. <!-- REVIEW TBD: confirm that reject also requires TOTP. -->

After you review a request, it moves to your reviewed items.

## Automation and CI/CD

If a pipeline runs `sail ui-plugins upload`, the upload returns `202 Accepted`. The bundle then waits for approval, so the new bundle is not live at the end of the command. Plan an approval step after each upload. <!-- REVIEW TBD: confirm the direct API behavior for UI plugin bundle uploads (create-ui-plugin-asset-bundle-v-1) and any change for personal access tokens. -->
