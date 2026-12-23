# Operation2

# Operation2

Import this model from the entry point of its package:

```typescript
import { Operation2 } from '@sailpoint/angular-sdk/custom_forms';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**op** | `string` | The operation to perform. | [default to undefined]
**path** | `string` | JSON Pointer to the field that the operation changes. | [default to undefined]
**from** | **(optional)** `string` | JSON Pointer to the source field, for the `move` and `copy` operations. | [default to undefined]
**value** | **(optional)** `any` | The value to add, replace or test. Its type depends on the field at `path`; for example a string for `/description` or an object of form element keys and values for `/formData` of a form instance. | [default to undefined]

