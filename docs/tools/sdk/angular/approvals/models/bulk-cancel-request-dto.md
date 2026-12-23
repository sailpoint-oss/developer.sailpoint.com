# BulkCancelRequestDTO

# BulkCancelRequestDTO

Import this model from the entry point of its package:

```typescript
import { BulkCancelRequestDTO } from '@sailpoint/angular-sdk/approvals';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**approvalIds** | `Array<string>` | Array of Approval IDs (UUIDs) to be bulk cancelled. At least one ID is required (400 otherwise). | [default to undefined]
**comment** | `string` | Comment to include with the bulk cancellation request. Required; an empty or blank comment is rejected with 400. | [default to undefined]

