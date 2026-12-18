# MfaClear1Config

# MfaClear1Config

Import this model from the entry point of its package:

```typescript
import { MfaClear1Config } from '@sailpoint/angular-sdk/mfa_configuration';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**mfaMethod** | `string` | Mfa method name. Null when the CLEAR1 method was never configured. | [default to undefined]
**enabled** | **(optional)** `boolean` | If MFA method is enabled. | [default to false]
**apiKey** | `string` | **Secret.** The API key for authenticating requests to the CLEAR1 provider. This field is always required in a PUT request, regardless of whether the MFA method is enabled. Responses mask this value. A GET response contains null when the CLEAR1 method was never configured. | [default to undefined]
**knownUserKeyFlowConfig** | **(optional)** `Mfaclear1knownuserkeyflowconfig` |  | [default to undefined]
**establishIdentityFlowConfig** | **(optional)** `Mfaclear1establishedidentityflowconfig` |  | [default to undefined]

