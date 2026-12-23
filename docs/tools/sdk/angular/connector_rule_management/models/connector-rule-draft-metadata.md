# ConnectorRuleDraftMetadata

# ConnectorRuleDraftMetadata

Import this model from the entry point of its package:

```typescript
import { ConnectorRuleDraftMetadata } from '@sailpoint/angular-sdk/connector_rule_management';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**requestType** | `string` | Whether the change creates a new rule or updates an existing one. | [default to undefined]
**status** | `string` | Status of the change. `PENDING_REVIEW` means the rule is being reviewed automatically and has not been sent to approvers yet. `PENDING_APPROVAL` means it is waiting for approvers. `REVIEW_REJECTED` means the automatic review rejected the rule, so it was not sent to approvers. `APPROVAL_REJECTED`, `APPROVAL_CANCELLED` and `APPROVAL_EXPIRED` mean the approval was rejected by an approver, cancelled, or expired before anyone approved it. In those four statuses the change is not applied and does not block the rule: the next create or update of the rule replaces it, and deleting the rule removes it. | [default to undefined]
**authorId** | **(optional)** `string` | The ID of the identity that submitted the change. | [default to undefined]
**created** | `string` | An ISO 8601 UTC timestamp when the change was submitted. | [default to undefined]
**modified** | **(optional)** `string` | An ISO 8601 UTC timestamp when the change was last modified. | [default to undefined]
**approval** | **(optional)** `ConnectorRuleDraftMetadataApproval` |  | [default to undefined]

