# FieldDetailsDto

# FieldDetailsDto

Import this model from the entry point of its package:

```typescript
import { FieldDetailsDto } from '@sailpoint/angular-sdk/machine_account_subtypes';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **(optional)** `string` | The name of the attribute. | [default to '']
**transform** | **(optional)** `object` | The transform to apply to the field. Null when the field has no transform. | [default to undefined]
**attributes** | **(optional)** `object` | Attributes required for the transform. | [default to undefined]
**isRequired** | **(optional)** `boolean` | Flag indicating whether or not the attribute is required. | [default to false]
**type** | **(optional)** `string` | The type of the attribute. | [default to 'string']
**isMultiValued** | **(optional)** `boolean` | Flag indicating whether or not the attribute is multi-valued. | [default to false]

