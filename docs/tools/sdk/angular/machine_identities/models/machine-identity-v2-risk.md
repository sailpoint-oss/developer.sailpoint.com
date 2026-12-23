# MachineIdentityV2Risk

# MachineIdentityV2Risk

Import this model from the entry point of its package:

```typescript
import { MachineIdentityV2Risk } from '@sailpoint/angular-sdk/machine_identities';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**score** | **(optional)** `number` | Normalised risk score 0.0-100.0. Null when the machine identity is not classified yet. | [default to undefined]
**severity** | **(optional)** `string` | Risk severity bucket. `UNKNOWN` when the machine identity is not classified yet. | [default to undefined]

