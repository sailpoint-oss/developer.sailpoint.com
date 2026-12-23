# MachineidentityV2

# MachineidentityV2

Import this model from the entry point of its package:

```typescript
import { MachineidentityV2 } from '@sailpoint/angular-sdk/machine_identities';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **(optional)** `string` | System-generated unique ID of the Object | [readonly] [default to undefined]
**name** | `string` | Name of the Object | [default to undefined]
**created** | **(optional)** `string` | Creation date of the Object | [readonly] [default to undefined]
**modified** | **(optional)** `string` | Last modification date of the Object | [readonly] [default to undefined]
**description** | **(optional)** `string` | Description of the machine identity. | [default to undefined]
**attributes** | **(optional)**  | A map of custom machine identity attributes. | [default to undefined]
**connectorAttributes** | **(optional)**  | A map of attributes sourced from the connector during aggregation. Null when connector attributes are not returned separately from `attributes`, or when the machine identity was created manually. | [default to undefined]
**manuallyEdited** | **(optional)** `boolean` | Indicates if the machine identity has been manually edited. | [default to false]
**manuallyCreated** | **(optional)** `boolean` | Indicates if the machine identity has been manually created. | [default to false]
**owners** | **(optional)** `MachineIdentityOwnersV2` |  | [default to undefined]
**subtype** | **(optional)** `string` | The subtype value associated to the machine identity. | [default to undefined]
**sourceId** | **(optional)** `string` | The source id associated to the machine identity. | [default to undefined]
**uuid** | **(optional)** `string` | The UUID associated to the machine identity directly aggregated from a source. Null for machine identities that were created manually. | [default to undefined]
**nativeIdentity** | **(optional)** `string` | The native identity associated to the machine identity directly aggregated from a source. | [default to undefined]
**datasetId** | **(optional)** `string` | The dataset id associated to the source from which the identity was retrieved. Null for machine identities that were created manually. | [default to undefined]
**environment** | **(optional)** `string` | The environment the machine identity belongs to. Null when the environment is not known. | [default to undefined]
**existsOnSource** | **(optional)** `string` | Indicates whether the machine identity still exists on the source. Manually created machine identities return `FALSE`. | [readonly] [default to undefined]
**status** | **(optional)** `string` | Operational status read from stored attributes.status; null when absent. | [default to undefined]
**resource** | **(optional)** `ResourceV2` |  | [default to undefined]
**source** | **(optional)** `MachineIdentityV2Source` |  | [default to undefined]
**userEntitlements** | **(optional)** `Array<UserEntitlementV2>` | The user entitlements associated to the machine identity. | [default to undefined]
**businessApplicationRefs** | **(optional)** `Array<BusinessApplicationRef>` | Optional Business Application references associated with this machine identity. Available when Business Applications is enabled for the tenant. On create and patch, at most one reference is allowed and is persisted as a `MANUAL` correlation. When Business Applications is not enabled, this field is null on responses and is rejected (`400`) if supplied on write. | [default to undefined]
**effectiveSanctionedStatus** | **(optional)** `SanctionedStatus` | Derived sanctioned status from linked Business Applications; `UNKNOWN` when no refs are present. Available when Business Applications is enabled for the tenant; null when it is not enabled. Read-only on create and patch input. | [readonly] [default to undefined]
**risk** | **(optional)** `MachineIdentityV2Risk` |  | [default to undefined]
**entroId** | **(optional)** `string` | Entro back-reference. Present when Entro enrichment is enabled for the tenant. Null means the identity is not Entro-correlated. Read-only; written only by aggregation. Not returned on older machine-identity versions. | [readonly] [default to undefined]
**insights** | **(optional)** `Array<string>` | Entro insights. Null means not Entro-correlated; an empty array means enriched with no insights. Read-only; written only by aggregation. Filter matches a whole element, not a substring. | [readonly] [default to undefined]
**sessionCount** | **(optional)** `number` | Entro session count. Null means not Entro-correlated and is not the same as 0. Read-only; written only by aggregation. | [readonly] [default to undefined]
**suspiciousSessionCount** | **(optional)** `number` | Entro suspicious session count. Null means not Entro-correlated and is not the same as 0. Read-only; written only by aggregation. | [readonly] [default to undefined]
**pendingLifecycleAction** | **(optional)** `MachineIdentityV2PendingLifecycleAction` |  | [default to undefined]
**isPluginInstalled** | **(optional)** `boolean` | Indicates whether the agent plugin is installed. Null when the value is not known. Read-only; written only by aggregation. | [readonly] [default to false]
**kind** | **(optional)** `string` | The kind of endpoint agent. Set only for AI agents; null for other subtypes and when the source does not report a known kind. | [readonly] [default to undefined]
**installedAt** | **(optional)** `string` | Install time of an `installation` AI agent, in RFC 3339 format, as reported by the source. Null for other agents and subtypes. | [readonly] [default to undefined]
**startedAt** | **(optional)** `string` | Start time of a `process` AI agent, in RFC 3339 format, as reported by the source. Null for other agents and subtypes. | [readonly] [default to undefined]
**lastSeen** | **(optional)** `string` | Last time the AI agent was seen on the endpoint, in UTC. Set only for AI agents; null when the source does not report it. | [readonly] [default to undefined]
**privilegeLevel** | **(optional)** `string` | Privilege level of the machine identity. Null when no privilege level is known. | [readonly] [default to undefined]

