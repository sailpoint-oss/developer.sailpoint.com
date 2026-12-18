# CreatePersonalAccessTokenResponse

# CreatePersonalAccessTokenResponse

Import this model from the entry point of its package:

```typescript
import { CreatePersonalAccessTokenResponse } from '@sailpoint/angular-sdk/personal_access_tokens';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | `string` | The ID of the personal access token (to be used as the username for Basic Auth). | [default to undefined]
**secret** | `string` | **Secret.** The secret of the personal access token (to be used as the password for Basic Auth). The API returns it only in this response. Store it in a safe place. | [default to undefined]
**scope** | `Array<string>` | Scopes of the personal  access token. | [default to undefined]
**name** | `string` | The name of the personal access token. Cannot be the same as other personal access tokens owned by a user. | [default to undefined]
**owner** | `PatOwner` |  | [default to undefined]
**created** | `string` | The date and time, down to the millisecond, when this personal access token was created. | [default to undefined]
**accessTokenValiditySeconds** | `number` | Number of seconds an access token is valid when generated using this Personal Access Token. If no value is specified, the token will be created with the default value of 43200. | [default to undefined]
**expirationDate** | `string` | Date and time, down to the millisecond, when this personal access token will expire. If not provided, the token will expire 6 months after its creation date. The value must be a valid date-time string between the current date and 6 months from the creation date. | [default to undefined]
**userAwareTokenNeverExpires** | **(optional)** `boolean` | Indicates that the user who created this personal access token acknowledged that the token never expires. `true` when the token was created without an `expirationDate`. | [default to false]
**integrationId** | **(optional)** `string` | ID of the vendor integration that the personal access token belongs to. Null when the token does not belong to a vendor integration. | [default to undefined]
**sendNotifications** | **(optional)** `boolean` | Indicates whether notifications are sent about this personal access token, for example before it expires. | [default to false]

