# ManualWorkItemDetails

# ManualWorkItemDetails

Import this model from the entry point of its package:

```typescript
import { ManualWorkItemDetails } from '@sailpoint/angular-sdk/access_requests';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**forwarded** | **(optional)** `boolean` | True if the request for this item was forwarded from one owner to another. | [default to false]
**originalOwner** | **(optional)** `IdentityReferenceWithEmail` |  | [default to undefined]
**currentOwner** | **(optional)** `IdentityReferenceWithEmail` |  | [default to undefined]
**modified** | **(optional)** `string` | Time at which item was modified. | [default to undefined]
**status** | **(optional)** `ManualWorkItemState` |  | [default to undefined]
**forwardHistory** | **(optional)** `Array<ApprovalForwardHistory>` | The history of approval forward action. | [default to undefined]
**currentOwners** | **(optional)** `Array<ApprovalOwnerGroupReference>` | Current owners of the work item, when it is assigned to several owners or owner groups. | [default to undefined]
**reviewedBy** | **(optional)** `IdentityReferenceWithEmail` |  | [default to undefined]
**reviewedByIdentities** | **(optional)** `Array<ApprovalDecisionReference>` | Identities or groups that reviewed the item, with their decisions. | [default to undefined]

