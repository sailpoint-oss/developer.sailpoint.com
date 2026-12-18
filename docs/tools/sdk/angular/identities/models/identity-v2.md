# IdentityV2

# IdentityV2

Import this model from the entry point of its package:

```typescript
import { IdentityV2 } from '@sailpoint/angular-sdk/identities';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **(optional)** `string` | System-generated unique ID of the identity. | [default to undefined]
**name** | **(optional)** `string` | Display name of the identity. | [default to undefined]
**alias** | **(optional)** `string` | Alternate unique identifier of the identity. Equivalent to the account name on the authoritative source. | [default to undefined]
**type** | **(optional)** `string` | The identity type. | [default to undefined]
**emailAddress** | **(optional)** `string` | Email address of the identity. | [default to undefined]
**identityStatus** | **(optional)** `string` | The identity\'s status in the system. | [default to undefined]
**processingState** | **(optional)** `string` | The processing state of the identity. | [default to undefined]
**_protected** | **(optional)** `boolean` | Whether the identity is protected from accidental deletion or modification. | [default to false]
**correlated** | **(optional)** `boolean` | Whether the identity is correlated to an authoritative account. | [default to false]
**inactive** | **(optional)** `boolean` | Whether the identity is inactive. | [default to false]
**isManager** | **(optional)** `boolean` | Whether this identity is a manager of another identity. | [default to false]
**locked** | **(optional)** `boolean` | Whether the identity is locked. | [default to false]
**disabled** | **(optional)** `boolean` | Whether the identity is disabled. | [default to false]
**manager** | **(optional)** `IdentityV2Manager` |  | [default to undefined]
**lifecycleState** | **(optional)** `LifecycleStateDto` | Lifecycle state name and whether that state was set manually. | [default to undefined]
**created** | **(optional)** `string` | Creation date of the identity. | [default to undefined]
**modified** | **(optional)** `string` | Last modification date of the identity. | [default to undefined]
**synced** | **(optional)** `string` | Last time the identity was synchronized to search. | [default to undefined]
**lastRefresh** | **(optional)** `string` | The last time the identity was refreshed by the system. | [default to undefined]
**privilegeLevel** | **(optional)** `IdentityV2PrivilegeLevel` |  | [default to undefined]
**firstName** | **(optional)** `string` | First name of the identity. | [default to undefined]
**lastName** | **(optional)** `string` | Last name of the identity. | [default to undefined]
**displayName** | **(optional)** `string` | Display name of the identity. | [default to undefined]
**email** | **(optional)** `string` | Primary email address of the identity. | [default to undefined]
**phone** | **(optional)** `string` | Phone number of the identity. | [default to undefined]
**status** | **(optional)** `string` | Status of the identity in SailPoint. | [default to undefined]
**employeeNumber** | **(optional)** `string` | Employee number of the identity. | [default to undefined]
**accessCount** | **(optional)** `number` | Number of access items assigned to the identity. | [default to undefined]
**entitlementCount** | **(optional)** `number` | Number of entitlements assigned to the identity. | [default to undefined]
**tagsCount** | **(optional)** `number` | Number of tags on the identity. | [default to undefined]
**roleCount** | **(optional)** `number` | Number of roles assigned to the identity. | [default to undefined]
**accountCount** | **(optional)** `number` | Number of accounts of the identity. | [default to undefined]
**accessProfileCount** | **(optional)** `number` | Number of access profiles assigned to the identity. | [default to undefined]
**identityProfile** | **(optional)** `IdentityV2IdentityProfile` |  | [default to undefined]
**source** | **(optional)** `IdentityV2Source` |  | [default to undefined]
**owns** | **(optional)**  | Objects that the identity owns, grouped by object type (for example sources, entitlements, accessProfiles, roles, apps, governanceGroups). Each group is a list of references. | [default to undefined]
**attributes** | **(optional)**  | Map of the identity attributes of the identity. | [default to undefined]
**tags** | **(optional)** `Array<string>` | Tags on the identity. | [default to undefined]
**pod** | **(optional)** `string` | Name of the pod of the tenant. | [default to undefined]
**org** | **(optional)** `string` | Name of the tenant. | [default to undefined]
**visibleSegments** | **(optional)** `Array<string>` | IDs of the segments that the identity is in. | [default to undefined]
**access** | **(optional)** `Array<{ [key: string]: any; }>` | Access items (roles, access profiles, entitlements) assigned to the identity. | [default to undefined]
**accounts** | **(optional)** `Array<{ [key: string]: any; }>` | Accounts of the identity. | [default to undefined]
**apps** | **(optional)** `Array<{ [key: string]: any; }>` | Applications that the identity has access to. | [default to undefined]

