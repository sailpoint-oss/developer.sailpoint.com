# ApprovalDecisionReference

# ApprovalDecisionReference

Import this model from the entry point of its package:

```typescript
import { ApprovalDecisionReference } from '@sailpoint/angular-sdk/access_requests';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **(optional)** `string` | Type of the reviewer. | [default to undefined]
**id** | **(optional)** `string` | ID of the reviewer. | [default to undefined]
**name** | **(optional)** `string` | Display name of the reviewer. | [default to undefined]
**decision** | **(optional)** `ManualWorkItemState` |  | [default to undefined]
**members** | **(optional)** `Array<ApprovalDecisionReferenceMembersInner>` | Members of the reviewer group that took part in the decision. | [default to undefined]

