# AuthProfile

# AuthProfile

Import this model from the entry point of its package:

```typescript
import { AuthProfile } from '@sailpoint/angular-sdk/auth_profile';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tenant** | **(optional)** `string` | Name of the tenant that the Authentication Profile belongs to. | [default to undefined]
**id** | **(optional)** `string` | ID of the Authentication Profile. | [default to undefined]
**name** | **(optional)** `string` | Authentication Profile name. | [default to undefined]
**offNetwork** | **(optional)** `boolean` | Use it to block access from off network. | [default to false]
**untrustedGeography** | **(optional)** `boolean` | Use it to block access from untrusted geoographies. | [default to false]
**applicationId** | **(optional)** `string` | Application ID. | [default to undefined]
**applicationName** | **(optional)** `string` | Application name. | [default to undefined]
**type** | **(optional)** `string` | Type of the Authentication Profile. | [default to undefined]
**strongAuthLogin** | **(optional)** `boolean` | Use it to enable strong authentication. | [default to false]
**authConfigs** | **(optional)** `Array<AuthProfileAuthConfigsInner>` | The authentication configurations of the Authentication Profile. Each item has a `type`. The other fields of an item depend on its type. This field cannot be changed with PATCH. | [default to undefined]

