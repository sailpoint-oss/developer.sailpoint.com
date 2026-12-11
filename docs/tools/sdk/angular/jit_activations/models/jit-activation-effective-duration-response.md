# JITActivationEffectiveDurationResponse

# JITActivationEffectiveDurationResponse

Import this model from the entry point of its package:

```typescript
import { JITActivationEffectiveDurationResponse } from '@sailpoint/angular-sdk/jit_activations';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**maxActivationPeriodMins** | `number` | Maximum activation duration in minutes allowed for the connection. | [default to undefined]
**maxActivationPeriodExtensionMins** | `number` | Maximum extension duration in minutes allowed for the connection. | [default to undefined]
**defaultMaxActivationPeriodMins** | `number` | Default activation duration in minutes for the connection. This value does not exceed `maxActivationPeriodMins`.  | [default to undefined]
**defaultMaxActivationPeriodExtensionMins** | `number` | Default extension duration in minutes for the connection. This value does not exceed `maxActivationPeriodExtensionMins`.  | [default to undefined]

