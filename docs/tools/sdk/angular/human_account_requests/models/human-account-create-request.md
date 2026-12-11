# HumanAccountCreateRequest

# HumanAccountCreateRequest

Import this model from the entry point of its package:

```typescript
import { HumanAccountCreateRequest } from '@sailpoint/angular-sdk/human_account_requests';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**identityId** | `string` | Id of the identity the account is requested for. | [default to undefined]
**subtypeId** | `string` | Id of the HUMAN account subtype of the account. Account creation must be enabled on this subtype. | [default to undefined]
**formId** | **(optional)** `string` | Id of the form the user filled in. Omit this when the request has no form. | [default to undefined]
**userInput** | **(optional)**  | Input collected from the user through the form. | [default to undefined]

