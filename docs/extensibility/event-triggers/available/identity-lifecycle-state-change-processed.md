---
id: identity-lifecycle-state-change-processed
title: Identity Lifecycle State Change Processed
pagination_label: Identity Lifecycle State Change Processed
sidebar_label: Identity Lifecycle State Change Processed
sidebar_class_name: identityLifecycleStateChangeProcessed
keywords: ['event', 'trigger', 'identity', 'lifecycle', 'state', 'processed', 'available']
description: Fires after the system processes an identity's lifecycle state change.
slug: /extensibility/event-triggers/triggers/identity-lifecycle-state-change-processed
tags: ['Event Triggers', 'Available Event Triggers', 'Fire and Forget']
---

## Event Context

Identity Lifecycle State Change Processed events occur after the system evaluates and applies the actions that you configured for a lifecycle state change. This event also fires for lifecycle state changes that make no changes to access.

Use this trigger for workflows that must start only after the system finishes provisioning for the lifecycle state change. If your workflow must start as soon as the lifecycle state changes, use the [Identity Lifecycle State Changed](./identity-lifecycle-state-changed.md) trigger.

This event trigger provides a flexible way to extend Joiner-Mover-Leaver processes.

Some uses cases for this trigger include the following:

- Notify HR, IT, or ticketing systems after the system completes all provisioning for the lifecycle state change.
- Start follow-up workflows that must run only after the system fully processes the access changes from the lifecycle state change.
- Make sure that the lifecycle state change is complete before the next step in an automation chain starts.

This is an example input from this trigger:

```json
{
  "identity": {
    "id": "identity-id",
    "name": "identity-name",
    "email": "identity-email@example.com",
    "authoritativeSource": {
      "id": "source-id",
      "name": "source-name",
      "sourceType": "source-type"
    }
  },
  "manager": {
    "id": "manager-id",
    "name": "manager-name",
    "email": "manager-email@example.com"
  },
  "previousState": {
    "name": "previous-state-name"
  },
  "newState": {
    "name": "new-state-name"
  },
  "changeDetails": {
    "isManual": true,
    "actor": {
      "id": "actor-id",
      "name": "actor-name",
      "email": "actor-email@example.com"
    },
    "process": "process-name"
  }
}
```

## Additional Information and Links

- **Trigger Type**: [FIRE_AND_FORGET](../trigger-types.md#fire-and-forget)
- [Identity Lifecycle State Changed](./identity-lifecycle-state-changed.md)
- [Triggers API](/docs/api/v2025/triggers/)
