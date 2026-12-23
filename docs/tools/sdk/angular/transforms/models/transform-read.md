# TransformRead

# TransformRead

Import this model from the entry point of its package:

```typescript
import { TransformRead } from '@sailpoint/angular-sdk/transforms';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | `string` | Unique name of this transform | [default to undefined]
**type** | `string` | The type of transform operation | [default to undefined]
**attributes** |  | Meta-data about the transform. Values in this map are specific to the type of transform to be executed. The service stores this map as given (a free-form JSON object), so it can also contain extra keys, for example the named variables of a `static` transform. The schemas below document the known attributes for each transform type. Types that need no attributes (for example `lower`, `upper`, `trim` or `iso3166`) can have null attributes. | [default to undefined]
**id** | `string` | Unique ID of this transform | [default to undefined]
**internal** | `boolean` | Indicates whether this is an internal SailPoint-created transform or a customer-created transform | [default to false]

