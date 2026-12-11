# JitActivationActivateRequest

# JitActivationActivateRequest

Import this model from the entry point of its package:

```typescript
import { JitActivationActivateRequest } from '@sailpoint/angular-sdk/jit_activations';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**connectionId** | `string` | Entitlement connection identifier for the activation. | [default to undefined]
**activationPeriodMins** | `number` | Requested activation duration in minutes. | [default to undefined]
**requestOrigin** | **(optional)** `string` | Origin of the request. | [default to 'api']
**metaData** | **(optional)** `JitActivationCallerMetadata` |  | [default to undefined]

