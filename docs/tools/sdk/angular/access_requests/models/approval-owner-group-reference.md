# ApprovalOwnerGroupReference

# ApprovalOwnerGroupReference

Import this model from the entry point of its package:

```typescript
import { ApprovalOwnerGroupReference } from '@sailpoint/angular-sdk/access_requests';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **(optional)** `string` | Type of the owner. | [default to undefined]
**id** | **(optional)** `string` | ID of the owner. | [default to undefined]
**name** | **(optional)** `string` | Display name of the owner. | [default to undefined]
**serialOrder** | **(optional)** `number` | Position of this owner in a serial approval chain. | [default to undefined]
**members** | **(optional)** `Array<IdentityReferenceWithEmail>` | Members of the owner group. | [default to undefined]

