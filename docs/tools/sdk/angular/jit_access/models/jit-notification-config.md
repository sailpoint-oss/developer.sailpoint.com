# JITNotificationConfig

# JITNotificationConfig

Import this model from the entry point of its package:

```typescript
import { JITNotificationConfig } from '@sailpoint/angular-sdk/jit_access';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | `string` | Notification configuration id. | [default to undefined]
**type** | `string` | Record type stored on the notification config. New rows use notification. | [default to undefined]
**subType** | `string` | Notification kind. Canonical values are activationReady, activationExtended, activationFailed, activationEndingSoon, and activationDeactivated. The service also persists other strings.  | [default to undefined]
**sendTo** | `Array<string>` | Recipient roles. Known values are user, userManager, policyOwner, entitlementOwner, sourceOwner, identity, and governanceGroup. Unknown values are stored and ignored when mail is sent.  | [default to undefined]
**identities** | **(optional)** `Array<string>` | Identity ids used when sendTo contains identity. | [default to undefined]
**governanceGroups** | **(optional)** `Array<string>` | Governance group ids used when sendTo contains governanceGroup. | [default to undefined]
**enabled** | **(optional)** `boolean` | Send toggle. Explicit false suppresses the notification. True means the notification is sent. A stored row with no value is returned as true.  | [default to true]
**createdAt** | **(optional)** `string` | Time the row was created (ISO-8601). | [default to undefined]
**updatedAt** | **(optional)** `string` | Time the row was last updated (ISO-8601). | [default to undefined]

