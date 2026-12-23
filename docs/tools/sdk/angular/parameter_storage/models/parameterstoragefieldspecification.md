# Parameterstoragefieldspecification

# Parameterstoragefieldspecification

Import this model from the entry point of its package:

```typescript
import { Parameterstoragefieldspecification } from '@sailpoint/angular-sdk/parameter_storage';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | `string` | The name of the field in `publicFields` or `privateFields`. | [default to undefined]
**label** | `string` | The display name of the field, in the language of the request. | [default to undefined]
**type** | `string` | The value type of the field. | [default to undefined]
**_private** | `boolean` | True when the field is stored in the encrypted `privateFields`, false when it is in `publicFields`. | [default to undefined]
**newLabel** | **(optional)** `string` | The display label for entering a new value of a private field. Present only for private fields. | [default to undefined]
**updateLabel** | **(optional)** `string` | The display label for the action that updates a private field. Present only for private fields. | [default to undefined]
**updatedAtLabel** | **(optional)** `string` | The display label for the time a private field was last updated. Present only for private fields. | [default to undefined]
**options** | **(optional)** `Array<ParameterstoragefieldspecificationOptionsInner>` | The allowed values of an `enum` field. | [default to undefined]
**_default** | **(optional)** `number` | The default value of the field, when it has one. | [default to undefined]

