---
id: connector-rule-approvals
title: Connector rule approvals
pagination_label: Connector Rule Approvals
sidebar_label: Connector Rule Approvals
sidebar_position: 2
sidebar_class_name: connectorRuleApprovals
keywords: ['rules', 'connector', 'approvals', 'guides']
description: Submit connector rule changes through the API, track them through approval, and handle the outcome.
slug: /extensibility/rules/guides/connector-rule-approvals
tags: ['Rules', 'Guides', 'Connector', 'Approvals']
---

## Overview

Changes to connector rules made with the [Connector Rule REST APIs](https://developer.sailpoint.com/docs/api/connector-rule-management) are held for approval before they take effect. In this guide you'll learn how to:

- Submit a connector rule create or update request.
- Track the pending change until it is approved, rejected, cancelled, or expired.
- Read the approver's comments and resubmit a change.
- Check that the rule is active.

For the status definitions and the full endpoint list, see [Connector Rule approval workflow](../connector-rules/index.md#connector-rule-approval-workflow).

![Connector Rule Approval Lifecycle](../img/connector_rule_approval_lifecycle.png)

## Before you begin

- You need an API token for a user with permission to create or update connector rules in your tenant (such as an Org Admin).
- Eligible approvers are individual identities who are **Org Admins** or hold the **Privileged Action Approver** user level (governance groups are not supported). One approval is required.
- Approvers must register a TOTP authenticator app before they can approve — even if your organization opted out of org-wide forced TOTP. Inline TOTP registration is not available during approval re-authentication.
- **Self-approval is disabled by default.** On an unconfigured tenant, requests are routed to all Org Admins and Privileged Action Approvers except the requester. If your tenant has only one Org Admin and no Privileged Action Approvers and that admin submits a change while Self Approval is disabled, the request fails immediately (`APPROVAL_REJECTED` by `System Automation`). To allow requestors to approve their own changes (still requiring manual approval and TOTP re-authentication), an admin can enable **Self Approval** in **Admin > Global > System Settings > Feature Settings > Approval Settings > Connector Rules**.

## Step 1: Validate the rule

Validate the rule before you submit it. Validation doesn't create a change.

```bash
curl -X POST "https://{tenant}.api.identitynow.com/connector-rules/v1/validate" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d @rule.json
```

## Step 2: Submit the change

Use `POST /connector-rules/v1` to create a rule, or `PUT /connector-rules/v1/{id}` to update one. A successful request returns `202 Accepted` with the rule `id` and `status` (`PENDING_REVIEW` or `PENDING_APPROVAL`). Save the `id` so you can track the change.

The live rule is not changed yet. The change waits in review or approval first.

## Step 3: Track the pending change

![CI/CD Polling Pattern](../img/connector_rule_cicd_polling.png)

Call `GET /connector-rules/v1/{id}/draft` to see the current status. Poll it until the status is no longer `PENDING_REVIEW` or `PENDING_APPROVAL`, or until the endpoint returns `404 Not Found`.

```bash
curl "https://{tenant}.api.identitynow.com/connector-rules/v1/{id}/draft" \
  -H "Authorization: Bearer $TOKEN"
```

When a draft is approved, it is promoted to the active rule and the draft record is removed, so `GET /connector-rules/v1/{id}/draft` returns `404 Not Found`. When you receive `404`, call `GET /connector-rules/v1/{id}` to confirm that the rule is active.

Approval is a human step, so poll at a modest interval (for example, every 30–60 seconds) rather than tight loops to avoid unnecessary API load and rate limiting.

## Step 4: Handle the outcome

| Status | What it means | What to do |
| --- | --- | --- |
| `PENDING_REVIEW` or `PENDING_APPROVAL` | The change is still in progress. | Keep waiting. You can't submit another change for this rule until this one finishes. |
| `404 Not Found` from `/draft` (Approved) | The draft was approved, promoted to the active version, and removed. | Continue to Step 5 to verify the active rule with `GET /connector-rules/v1/{id}`. |
| `REVIEW_REJECTED` | Automated review rejected the draft. It was not sent for approval. | Read `draft.approval`, fix the rule, and resubmit. |
| `APPROVAL_REJECTED` | An approver rejected the change (or `System Automation` rejected it because no eligible approvers were available). | Read `draft.approval.decidedBy` and `draft.approval.comments`, fix the rule, and resubmit. |
| `APPROVAL_CANCELLED` | The change was cancelled before approval. | Resubmit if you still need the change. |
| `APPROVAL_EXPIRED` | The change was not approved within the 30-day timeout. | Resubmit the change. |

A resubmitted change replaces a draft in a non-blocking status (`REVIEW_REJECTED`, `APPROVAL_REJECTED`, `APPROVAL_CANCELLED`, or `APPROVAL_EXPIRED`).

## Step 5: Confirm the rule is active

After approval, confirm that the active version is the one you expect.

```bash
curl "https://{tenant}.api.identitynow.com/connector-rules/v1/{id}" \
  -H "Authorization: Bearer $TOKEN"
```

Check that `sourceCode.version` and `sourceCode.script` match your change.

Then attach the rule to a source, as described in [Attaching connector-related Rules to sources](../connector-rules/index.md#attaching-connector-related-rules-to-sources).

## Approver checklist

![Approver Re-Authentication Flow](../img/connector_rule_approver_reauth.png)

If you approve changes in your tenant:

1. Open **Approvals > Connector Rules** in the Identity Security Cloud UI.
2. Review the pending rule code and change details.
3. Choose **Approve**, **Reject**, **Cancel**, or **Reassign**. Reassignment is restricted to eligible approvers (Org Admins and Privileged Action Approvers). A rejection requires a comment so the requester knows what to fix.
4. When approving, complete re-authentication when prompted:
   - If your tenant uses SAML SSO, sign in through your identity provider first.
   - Enter your TOTP one-time code.
   - If time-bound TOTP is enabled for your tenant, a verified TOTP session is reused for subsequent approvals within the configured window (default 15 minutes, same user and login session; skipped prompts do not extend the window).
   - Reject, cancel, and reassign actions do not require TOTP.

:::info

If you have not registered a TOTP authenticator app, you are redirected to the **"Authenticator app not set up"** page (`/ui/mfa-not-registered`) and cannot complete approval inline. Register a TOTP authenticator app in a separate session and retry, or reassign the request to another eligible approver who has TOTP registered.

:::

### Self-approval configuration

Admins can enable **Self Approval** in **Admin > Global > System Settings > Feature Settings > Approval Settings > Connector Rules**:

- Requests are assigned only to the requester; other reviewers are not assigned or notified, and reminders are turned off.
- Self-approval never auto-approves — the requester must still open **Approvals > Connector Rules** and manually approve with an eligible role and TOTP re-authentication.
- Enabling Self Approval clears any previously saved reviewers; if you later disable it, you must re-add custom reviewers.

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| `400 Bad Request` (`REFERENCE_CONFLICT`) on `PUT` or `DELETE` | The rule already has a pending change. | Wait for the pending change to finish (or cancel it), then retry. |
| `400 Bad Request` (`REFERENCE_CONFLICT`) on `POST` | A rule with the same name already exists (active or pending). | Use a different name, or update the existing rule. |
| All writes return `400 Bad Request` | Connector rule changes are disabled for the tenant. | Contact SailPoint support. |
| A new rule doesn't appear in `GET /connector-rules/v1` and `GET /connector-rules/v1/{id}` returns `404` | The new rule is still pending approval. | Check its draft status with `GET /connector-rules/v1/{id}/draft`. |
| `GET /connector-rules/v1/{id}/draft` returns `404` after being `PENDING_APPROVAL` | The draft was approved and promoted to the active rule (or the rule was deleted). | Call `GET /connector-rules/v1/{id}` to confirm the active rule. |
| Request immediately becomes `APPROVAL_REJECTED` by `System Automation` | Self Approval is disabled and the tenant has no other eligible approvers (for example, a single-admin tenant). | Add another Org Admin or assign the **Privileged Action Approver** user level, or enable **Self Approval** in **Admin > Global > System Settings > Feature Settings > Approval Settings > Connector Rules**. |
| Approver is redirected to **"Authenticator app not set up"** (`/ui/mfa-not-registered`) | The approver does not have a TOTP authenticator registered (inline registration is not offered during approval). | Register a TOTP authenticator app in a separate session and retry, or reassign the request to an eligible approver who has TOTP registered. |
