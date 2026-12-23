# IdentityHistoryResponse

# IdentityHistoryResponse

Import this model from the entry point of its package:

```typescript
import { IdentityHistoryResponse } from '@sailpoint/angular-sdk/identity_history';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **(optional)** `string` | the identity ID | [default to undefined]
**displayName** | **(optional)** `string` | the display name of the identity | [default to undefined]
**snapshot** | **(optional)** `string` | the date when the identity record was created | [default to undefined]
**deletedDate** | **(optional)** `string` | the date when the identity was deleted. Null when the identity is not deleted. | [default to undefined]
**latestEventSnapshotDate** | **(optional)** `string` | The date of the latest event of the identity. Null when the identity has no events, or when this date is not enabled for the tenant. | [default to undefined]
**accessItemCount** | **(optional)**  | A map containing the count of each access item | [default to undefined]
**attributes** | **(optional)**  | A map containing the identity attributes | [default to undefined]

