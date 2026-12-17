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

<!-- REVIEW: This guide is new. Items marked TBD are unsettled and must be confirmed before publishing. -->

## Overview

Changes to connector rules made with the [Connector Rule REST APIs](https://developer.sailpoint.com/docs/api/connector-rule-management) are held for approval before they take effect. In this guide you'll learn how to:

- Submit a connector rule create or update request.
- Track the pending change until it is approved, rejected, cancelled, or expired.
- Read the approver's comments and resubmit a change.
- Check that the rule is active.

For the status definitions and the full endpoint list, see [Connector Rule approval workflow](../connector-rules/index.md#connector-rule-approval-workflow).

![Connector Rule Approval Lifecycle](../img/connector_rule_approval_lifecycle.png)

## Before you begin

- You need an API token for a user who can create or update connector rules in your tenant. <!-- REVIEW TBD: confirm the required API scope or role. -->
- By default, the requester can approve their own change. If an administrator turned off self-approval, an Org Admin or a user with the `privileged-action-approver` capability must approve it. See [Who can approve](../connector-rules/index.md#who-can-approve).
- Each approver needs a TOTP (one-time code) authenticator. If an approver has no authenticator, Identity Security Cloud prompts them to register one the first time they approve.

## Step 1: Validate the rule

Validate the rule before you submit it. Validation doesn't create a change.

```bash
curl -X POST "https://{tenant}.api.identitynow.com/connector-rules/v1/validate" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d @rule.json
```

## Step 2: Submit the change

Use `POST /connector-rules/v1` to create a rule, or `PUT /connector-rules/v1/{id}` to update one. A successful request returns `202 Accepted` with the change `id` and `status`. Save the `id` so you can track the change.

The live rule is not changed yet. The change waits in review or approval first.

## Step 3: Track the pending change

![CI/CD Polling Pattern](../img/connector_rule_cicd_polling.png)

Call `GET /connector-rules/v1/{id}/draft` to see the current status. Poll it until the status is no longer `PENDING_REVIEW` or `PENDING_APPROVAL`.

```bash
curl "https://{tenant}.api.identitynow.com/connector-rules/v1/{id}/draft" \
  -H "Authorization: Bearer $TOKEN"
```

Approval is a human step, so polling more often than needed doesn't speed it up. <!-- REVIEW TBD: confirm recommended polling interval and any rate limits. -->

## Step 4: Handle the outcome

| Status | What it means | What to do |
| --- | --- | --- |
| `PENDING_REVIEW` or `PENDING_APPROVAL` | The change is still in progress. | Keep waiting. You can't submit another change for this rule until this one finishes. |
| Approved (rule is active) | The draft is now the active version. | Continue to Step 5. |
| `REVIEW_REJECTED` | Automated review rejected the draft. It was not sent for approval. | Read `draft.approval`, fix the rule, and resubmit. |
| `APPROVAL_REJECTED` | An approver rejected the change. | Read `draft.approval.decidedBy` and `draft.approval.comments`, fix the rule, and resubmit. |
| `APPROVAL_CANCELLED` | The change was cancelled before approval. | Resubmit if you still need the change. |
| `APPROVAL_EXPIRED` | The change was not approved or rejected within 30 days. | Resubmit the change. |

A resubmitted change replaces a draft in a non-blocking status (`REVIEW_REJECTED`, `APPROVAL_REJECTED`, `APPROVAL_CANCELLED`, or `APPROVAL_EXPIRED`).

## Step 5: Confirm the rule is active

After approval, confirm that the active version is the one you expect.

```bash
curl "https://{tenant}.api.identitynow.com/connector-rules/v1/{id}" \
  -H "Authorization: Bearer $TOKEN"
```

Check that the `sourceCode.version` matches your change. <!-- REVIEW TBD: confirm the version field to check. -->

Then attach the rule to a source, as described in [Attaching connector-related Rules to sources](../connector-rules/index.md#attaching-connector-related-rules-to-sources).

## Approver checklist

```mermaid
flowchart LR
  A["Open request<br/>Approvals > Connector Rules"] --> B{"Approve or reject?"}
  B -- Reject --> R["APPROVAL_REJECTED<br/>Active version stays"]
  B -- Approve --> C{"TOTP verified in<br/>the last 15 minutes?"}
  C -- Yes --> OK["Approved<br/>Draft becomes active"]
  C -- No --> D{"SSO tenant?"}
  D -- Yes --> E["Sign in with<br/>identity provider"] --> F["Enter TOTP code"]
  D -- No --> F
  F -- Valid --> OK
  F -- Invalid --> X["Approval fails<br/>Try again"]
```

The requester can be the approver when self-approval is on. The TOTP step applies in both cases.

If you approve changes in your tenant:

1. Open **Approvals** and select the **Connector Rules** tab to find the requests assigned to you.
2. Review the rule code and the change. <!-- REVIEW TBD: confirm how the Approvals UI shows the change against the active version. -->
3. Approve or reject with a comment. A rejection needs a comment so the requester knows what to fix.
4. Re-authenticate when prompted. If your tenant uses SSO, you sign in through your identity provider. Then enter your TOTP one-time code. You must enter the code also when you approve your own change.

After you authenticate with TOTP, the verification stays active for 15 minutes. After 15 minutes, you must authenticate again.

If you have no TOTP authenticator, Identity Security Cloud prompts you to register one the first time you approve. You can also register one in advance. If the TOTP code fails, the approval fails. Enter a new code and try again. <!-- REVIEW TBD: confirm the failure message. -->

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| `400 Bad Request` on `PUT` or `DELETE` | The rule already has a pending change. | Wait for the pending change to finish, then retry. <!-- REVIEW TBD: confirm the response code. --> |
| `400 Bad Request` on `POST` | A rule with the same name already exists. | Use a different name, or update the existing rule. <!-- REVIEW TBD: 400 vs 409 for name conflicts is unsettled. --> |
| All writes return `400 Bad Request` | Changes are disabled for the tenant. | Contact SailPoint support. <!-- REVIEW TBD: confirm the response code and support path. --> |
| A new rule doesn't appear in the list | It is still pending approval. | Check its draft status with `GET /connector-rules/v1/{id}/draft`. <!-- REVIEW TBD: confirm behavior. --> |
