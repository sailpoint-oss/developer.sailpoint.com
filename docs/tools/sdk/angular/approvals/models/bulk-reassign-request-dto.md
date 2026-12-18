# BulkReassignRequestDTO

# BulkReassignRequestDTO

Import this model from the entry point of its package:

```typescript
import { BulkReassignRequestDTO } from '@sailpoint/angular-sdk/approvals';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**approvalIds** | `Array<string>` | Array of Approval IDs (UUIDs) to be bulk reassigned. At least one ID is required (400 otherwise). | [default to undefined]
**comment** | `string` | Comment to include with the bulk reassignment request. Required; an empty or blank comment is rejected with 400. | [default to undefined]
**reassignFrom** | **(optional)** `string` | Identity ID from which the approval requests are being reassigned | [default to undefined]
**reassignTo** | **(optional)** `string` | ReassignTo signifies the Identity ID that the approval request is being reassigned to | [default to undefined]

