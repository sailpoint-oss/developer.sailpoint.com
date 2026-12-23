# IdentityAttributeNames

# IdentityAttributeNames

Import this model from the entry point of its package:

```typescript
import { IdentityAttributeNames } from '@sailpoint/angular-sdk/identity_attributes';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ids** | **(optional)** `Array<string>` | List of identity attributes\' technical names. | [default to undefined]
**ensureNotUsedInCorrelation** | **(optional)** `boolean` | If true, the service checks that no identity attribute in the list is used in a correlation configuration before it deletes them. | [default to false]

