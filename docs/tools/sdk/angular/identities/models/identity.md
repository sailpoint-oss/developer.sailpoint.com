# Identity

# Identity

Import this model from the entry point of its package:

```typescript
import { Identity } from '@sailpoint/angular-sdk/identities';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **(optional)** `string` | System-generated unique ID of the identity | [readonly] [default to undefined]
**name** | `string` | The identity\'s name is equivalent to its Display Name attribute. | [default to undefined]
**created** | **(optional)** `string` | Creation date of the identity | [readonly] [default to undefined]
**modified** | **(optional)** `string` | Last modification date of the identity | [readonly] [default to undefined]
**alias** | **(optional)** `string` | The identity\'s alternate unique identifier is equivalent to its Account Name on the authoritative source account schema. | [default to undefined]
**emailAddress** | **(optional)** `string` | The email address of the identity | [default to undefined]
**processingState** | **(optional)** `string` | The processing state of the identity | [default to undefined]
**identityStatus** | **(optional)** `string` | The identity\'s status in the system | [default to undefined]
**managerRef** | **(optional)** `IdentityManagerRef` |  | [default to undefined]
**isManager** | **(optional)** `boolean` | Whether this identity is a manager of another identity | [default to false]
**lastRefresh** | **(optional)** `string` | The last time the identity was refreshed by the system | [default to undefined]
**attributes** | **(optional)** `object` | A map with the identity attributes for the identity | [default to undefined]
**lifecycleState** | **(optional)** `LifecycleStateDto` | Lifecycle state details that include lifecycle state name and whether this lifecycle state has been set manually. Null when the identity has no lifecycle state. | [default to undefined]
**isProtected** | **(optional)** `boolean` | Whether the identity is protected from accidental deletion or modification. | [default to false]
**processingDetails** | **(optional)** `ProcessingDetails` | Details of the last processing failure of the identity: when it failed, in which stage, how many retries were made and the error message. Null when the identity has no processing error. | [default to undefined]

