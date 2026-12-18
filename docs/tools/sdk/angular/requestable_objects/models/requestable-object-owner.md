# RequestableObjectOwner

# RequestableObjectOwner

Import this model from the entry point of its package:

```typescript
import { RequestableObjectOwner } from '@sailpoint/angular-sdk/requestable_objects';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **(optional)** `string` | The type of the owner. It is IDENTITY. When the `term` query parameter is used (results come from the search service), the type can be null. | [default to undefined]
**id** | **(optional)** `string` | Identity ID. | [default to undefined]
**name** | **(optional)** `string` | Identity\'s human-readable display name. | [default to undefined]
**email** | **(optional)** `string` | Identity\'s email address. | [default to undefined]

