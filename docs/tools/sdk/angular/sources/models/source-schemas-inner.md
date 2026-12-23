# SourceSchemasInner

# SourceSchemasInner

Import this model from the entry point of its package:

```typescript
import { SourceSchemasInner } from '@sailpoint/angular-sdk/sources';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **(optional)** `string` | Type of object being referenced. | [default to undefined]
**id** | **(optional)** `string` | Schema ID. | [default to undefined]
**name** | **(optional)** `string` | Schema\'s human-readable display name. | [default to undefined]
**configuration** | **(optional)**  | Extra configuration of the schema, for example the group member attribute of a group schema or the dataset and resource of a resource schema. This is an empty object when the schema has no extra configuration. | [readonly] [default to undefined]

