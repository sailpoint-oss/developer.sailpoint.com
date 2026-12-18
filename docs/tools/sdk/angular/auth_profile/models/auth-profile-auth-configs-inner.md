# AuthProfileAuthConfigsInner

# AuthProfileAuthConfigsInner

Import this model from the entry point of its package:

```typescript
import { AuthProfileAuthConfigsInner } from '@sailpoint/angular-sdk/auth_profile';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **(optional)** `string` | Type of the authentication configuration. | [readonly] [default to undefined]
**offNetwork** | **(optional)** `boolean` | Only for type `BLOCK`. Blocks access from off network. | [default to false]
**untrustedGeography** | **(optional)** `boolean` | Only for type `BLOCK`. Blocks access from untrusted geographies. | [default to false]
**strongAuthLogin** | **(optional)** `boolean` | Only for type `MFA`. Enables strong authentication. | [default to false]
**applicationId** | **(optional)** `string` | Only for type `PTA`. ID of the source that is used for pass-through authentication. | [default to undefined]
**applicationName** | **(optional)** `string` | Only for type `PTA`. Name of the source that is used for pass-through authentication. | [default to undefined]
**publicKey** | **(optional)** `string` | Only for type `PTA`. The public key of the pass-through authentication source, in PEM format. Present only when the source has a public key. | [default to undefined]

