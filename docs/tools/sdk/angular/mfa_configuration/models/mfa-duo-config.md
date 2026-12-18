# MfaDuoConfig

# MfaDuoConfig

Import this model from the entry point of its package:

```typescript
import { MfaDuoConfig } from '@sailpoint/angular-sdk/mfa_configuration';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**mfaMethod** | **(optional)** `string` | Mfa method name | [default to undefined]
**enabled** | **(optional)** `boolean` | If MFA method is enabled. | [default to false]
**host** | **(optional)** `string` | The server host name or IP address of the MFA provider. | [default to undefined]
**accessKey** | **(optional)** `string` | **Secret.** The secret key for authenticating requests to the MFA provider. Responses always mask this value: they show only its first and last character, for example `q******y`. In a PUT request, a masked value keeps the access key that is stored already. If the value is missing, the service generates one. | [default to undefined]
**identityAttribute** | **(optional)** `string` | Optional. The name of the attribute for mapping IdentityNow identity to the MFA provider. | [default to undefined]
**secretKey** | **(optional)** `string` | **Secret.** The Duo secret key (skey) of the Duo Web SDK application. Required in a PUT request. Responses always mask this value: they show only its first and last character, for example `1******B`. In a PUT request, a masked value keeps the secret key that is stored already. | [default to undefined]
**integrationKey** | **(optional)** `string` | The Duo integration key (ikey) of the Duo Web SDK application. Required in a PUT request. | [default to undefined]

