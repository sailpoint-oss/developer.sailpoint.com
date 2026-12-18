# FormOwner

# FormOwner

Import this model from the entry point of its package:

```typescript
import { FormOwner } from '@sailpoint/angular-sdk/custom_forms';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **(optional)** `string` | FormOwnerType value. IDENTITY FormOwnerTypeIdentity | [default to undefined]
**id** | **(optional)** `string` | Unique identifier of the form\'s owner. | [default to undefined]
**name** | **(optional)** `string` | Name of the form\'s owner. Only used by the export and import endpoints, where the owner is a reference with type, id and name. | [default to undefined]
**fullName** | **(optional)** `string` | Name of the form\'s owner, read from the identity service. It is returned in responses and ignored in requests. | [readonly] [default to undefined]

