# MachineIdentityResponse

# MachineIdentityResponse

Import this model from the entry point of its package:

```typescript
import { MachineIdentityResponse } from '@sailpoint/angular-sdk/machine_identities';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **(optional)** `string` | System-generated unique ID of the Object | [readonly] [default to undefined]
**name** | `string` | Name of the Object | [default to undefined]
**created** | **(optional)** `string` | Creation date of the Object | [readonly] [default to undefined]
**modified** | **(optional)** `string` | Last modification date of the Object | [readonly] [default to undefined]
**nativeIdentity** | `string` | The native identity associated to the machine identity directly aggregated from a source | [default to undefined]
**description** | **(optional)** `string` | Description of machine identity | [default to undefined]
**attributes** | **(optional)** `object` | A map of custom machine identity attributes | [default to undefined]
**subtype** | `string` | The subtype value associated to the machine identity | [default to undefined]
**owners** | **(optional)** `MachineIdentityDtoOwners` |  | [default to undefined]
**sourceId** | **(optional)** `string` | The source id associated to the machine identity | [default to undefined]
**uuid** | **(optional)** `string` | The UUID associated to the machine identity directly aggregated from a source. Null for machine identities that were created manually. | [default to undefined]
**manuallyEdited** | **(optional)** `boolean` | Indicates if the machine identity has been manually edited | [default to false]
**manuallyCreated** | **(optional)** `boolean` | Indicates if the machine identity has been manually created | [default to false]
**source** | **(optional)** `object` | The source of the machine identity | [default to undefined]
**datasetId** | **(optional)** `string` | The dataset id associated to the source in which the identity was retrieved from. Null for machine identities that were created manually. | [default to undefined]
**userEntitlements** | **(optional)** `Array<MachineIdentityResponseUserEntitlements>` | The user entitlements associated to the machine identity | [default to undefined]
**existsOnSource** | **(optional)** `string` | Indicates whether the machine identity still exists on its source. Manually created machine identities return `FALSE`. | [readonly] [default to undefined]
**businessApplicationRefs** | **(optional)** `Array<BusinessApplicationRef>` | Business Application references associated with this machine identity. Available when Business Applications is enabled for the tenant; null when it is not enabled. On create and patch, at most one reference is allowed and is persisted as a `MANUAL` correlation. | [default to undefined]
**effectiveSanctionedStatus** | **(optional)** `SanctionedStatus` | Derived sanctioned status from linked Business Applications; `UNKNOWN` when no refs are present. Available when Business Applications is enabled for the tenant; null when it is not enabled. | [readonly] [default to undefined]
**privilegeLevel** | **(optional)** `string` | Privilege level of the machine identity. Null when no privilege level is known. | [readonly] [default to undefined]

