# AccountDeleteConfigDtoApprovalConfig

# AccountDeleteConfigDtoApprovalConfig

Import this model from the entry point of its package:

```typescript
import { AccountDeleteConfigDtoApprovalConfig } from '@sailpoint/angular-sdk/sources';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**approvers** | **(optional)** `string` | Comma-separated list of the approvers of an account deletion request, in order. Values can be `manager`, `sourceOwner`, `accountOwner` and `workgroup:{workgroupId}`. | [default to undefined]
**comments** | **(optional)** `string` | Specifies when a comment is required: for all decisions (ALL), only to approve (APPROVAL), only to reject (REJECTION), or never (OFF). | [default to undefined]

