---
id: identity-lifecycle-state-changed
title: Identity Lifecycle State Changed
pagination_label: Identity Lifecycle State Changed
sidebar_label: Identity Lifecycle State Changed
sidebar_class_name: identityLifecycleStateChanged
keywords: ['event', 'trigger', 'identity', 'lifecycle', 'state', 'changed', 'available']
description: Fires after an identity's lifecycle state changes.
slug: /extensibility/event-triggers/triggers/identity-lifecycle-state-changed
tags: ['Event Triggers', 'Available Event Triggers', 'Fire and Forget']
---

## Event Context

Identity Lifecycle State Changed events occur after the `cloudLifecycleState` attribute of an identity changes, for example from `active` to `inactive`. This trigger is similar to the [Identity Attributes Changed](./identity-attribute-changed.md) trigger, but it fires only for lifecycle state changes.

This event fires before the system processes the actions that you configured for the new lifecycle state, such as access changes. If your workflow must wait until those actions are complete, use the [Identity Lifecycle State Change Processed](./identity-lifecycle-state-change-processed.md) trigger.

This event trigger provides a flexible way to extend Joiner-Mover-Leaver processes.

Some uses cases for this trigger include the following:

- After an identity becomes active, start onboarding steps. For example, assign initial access or send a welcome email.
- After an identity enters a leave of absence state, tell a system or team to pause or adjust access.
- After an identity moves to a terminated state, tell downstream systems to start offboarding tasks.

This is an example input from this trigger:

```json
{
  "identity": {
    "id": "ee769173319b41d19ccec6cea52f237b",
    "name": "john.doe",
    "type": "IDENTITY"
  },
  "oldLifecycleState": "preHire",
  "newLifecycleState": "active"
}
```

## Additional Information and Links

- **Trigger Type**: [FIRE_AND_FORGET](../trigger-types.md#fire-and-forget)
- [Identity Lifecycle State Change Processed](./identity-lifecycle-state-change-processed.md)
- [Triggers API](/docs/api/v2025/triggers/)
