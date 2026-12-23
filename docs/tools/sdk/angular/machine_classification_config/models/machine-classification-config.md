# MachineClassificationConfig

# MachineClassificationConfig

Import this model from the entry point of its package:

```typescript
import { MachineClassificationConfig } from '@sailpoint/angular-sdk/machine_classification_config';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**sourceId** | **(optional)** `string` | ID of the source the config belongs to. Null when no config is saved for the source yet and the API returns the default config. | [readonly] [default to undefined]
**enabled** | **(optional)** `boolean` | Indicates whether Classification is enabled for a Source | [default to false]
**classificationMethod** | **(optional)** `string` | Classification Method | [default to undefined]
**criteria** | **(optional)** `MachineClassificationCriteriaLevel1` |  | [default to undefined]
**created** | **(optional)** `string` | Date the config was created. Null when no config is saved for the source yet. | [default to undefined]
**modified** | **(optional)** `string` | Date the config was last updated | [default to undefined]

