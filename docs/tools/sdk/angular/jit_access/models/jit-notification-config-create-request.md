# JITNotificationConfigCreateRequest

# JITNotificationConfigCreateRequest

Import this model from the entry point of its package:

```typescript
import { JITNotificationConfigCreateRequest } from '@sailpoint/angular-sdk/jit_access';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**subType** | **(optional)** `string` | Notification kind. Canonical values are activationReady, activationExtended, activationFailed, activationEndingSoon, and activationDeactivated. Other strings are stored. When this field is omitted or null, the service stores JITActivationEmail.  | [default to undefined]
**sendTo** | **(optional)** `Array<string>` | Recipient roles. Known values are user, userManager, policyOwner, entitlementOwner, sourceOwner, identity, and governanceGroup. Omit the field or send an empty array. The service stores an empty list.  | [default to undefined]
**identities** | **(optional)** `Array<string>` | Identity ids used when sendTo contains identity. Omitted is stored as null. | [default to undefined]
**governanceGroups** | **(optional)** `Array<string>` | Governance group ids used when sendTo contains governanceGroup. Omitted is stored as null. | [default to undefined]
**enabled** | **(optional)** `boolean` | Send toggle. Explicit false suppresses the notification. Omit the field to leave it active. The service stores true when the field is omitted.  | [default to true]

