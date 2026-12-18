# ApprovalStatusDto

# ApprovalStatusDto

Import this model from the entry point of its package:

```typescript
import { ApprovalStatusDto } from '@sailpoint/angular-sdk/access_requests';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**approvalId** | **(optional)** `string` | Unique identifier for the approval. May be null; use the `approvalIds` list on the item status to get the populated approval IDs. | [default to undefined]
**forwarded** | **(optional)** `boolean` | True if the request for this item was forwarded from one owner to another. | [default to false]
**forwardHistory** | **(optional)** `Array<ApprovalForwardHistory>` | The history of approval forward action. | [default to undefined]
**originalOwner** | **(optional)** `IdentityReferenceWithEmail` |  | [default to undefined]
**currentOwner** | **(optional)** `IdentityReferenceWithEmail` |  | [default to undefined]
**currentOwners** | **(optional)** `Array<ApprovalOwnerGroupReference>` | Current owners of the work item, when it is assigned to several owners or owner groups. | [default to undefined]
**reviewedBy** | **(optional)** `IdentityReferenceWithEmail` |  | [default to undefined]
**reviewedByIdentities** | **(optional)** `Array<ApprovalDecisionReference>` | Identities or groups that reviewed the item, with their decisions. | [default to undefined]
**modified** | **(optional)** `string` | Time at which item was modified. | [default to undefined]
**status** | **(optional)** `ManualWorkItemState` |  | [default to undefined]
**scheme** | **(optional)** `ApprovalScheme` |  | [default to undefined]
**errorMessages** | **(optional)** `Array<ErrorMessageDto>` | If the request failed, includes any error messages that were generated. | [default to undefined]
**comment** | **(optional)** `string` | Comment, if any, provided by the approver. | [default to undefined]
**approverComments** | **(optional)** `Array<ApprovalStatusDtoApproverCommentsInner>` | Comments added by approvers on this approval step. | [default to undefined]
**startDate** | **(optional)** `string` | The date the access is scheduled to be provisioned (sunrise date), if one was requested. | [default to undefined]
**removeDate** | **(optional)** `string` | The date the role or access profile or entitlement is no longer assigned to the specified identity. | [default to undefined]
**timeoutConfig** | **(optional)** `ApprovalStatusDtoTimeoutConfig` |  | [default to undefined]
**approvalCriteria** | **(optional)** `ApprovalStatusDtoApprovalCriteria` |  | [default to undefined]

