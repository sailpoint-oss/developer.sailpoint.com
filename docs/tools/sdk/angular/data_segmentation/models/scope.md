# Scope

# Scope

Import this model from the entry point of its package:

```typescript
import { Scope } from '@sailpoint/angular-sdk/data_segmentation';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**scope** | **(optional)** `ScopeType` |  | [default to undefined]
**visibility** | **(optional)** `ScopeVisibilityType` |  | [default to undefined]
**scopeFilter** | **(optional)** `VisibilityCriteria` | The filter that selects the objects of the scope. `null` when the visibility is not `FILTER`. | [default to undefined]
**scopeSelection** | **(optional)** `Array<Ref>` | The objects selected for the scope. `null` when the visibility is not `SELECTION`. | [default to undefined]

