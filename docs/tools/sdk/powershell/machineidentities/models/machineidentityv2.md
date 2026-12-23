# Machineidentityv2

# Machineidentityv2

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | System-generated unique ID of the Object | [optional] [readonly] 
**Name** | **String** | Name of the Object | [required]
**Created** | **System.DateTime** | Creation date of the Object | [optional] [readonly] 
**Modified** | **System.DateTime** | Last modification date of the Object | [optional] [readonly] 
**Description** | **String** | Description of the machine identity. | [optional] 
**Attributes** | **map[string]AnyType** | A map of custom machine identity attributes. | [optional] 
**ConnectorAttributes** | **map[string]AnyType** | A map of attributes sourced from the connector during aggregation. Null when connector attributes are not returned separately from `attributes`, or when the machine identity was created manually. | [optional] 
**ManuallyEdited** | **Boolean** | Indicates if the machine identity has been manually edited. | [optional] [default to $false]
**ManuallyCreated** | **Boolean** | Indicates if the machine identity has been manually created. | [optional] [default to $false]
**Owners** | [**MachineIdentityOwnersV2**](machine-identity-owners-v2) |  | [optional] 
**Subtype** | **String** | The subtype value associated to the machine identity. | [optional] 
**SourceId** | **String** | The source id associated to the machine identity. | [optional] 
**Uuid** | **String** | The UUID associated to the machine identity directly aggregated from a source. Null for machine identities that were created manually. | [optional] 
**NativeIdentity** | **String** | The native identity associated to the machine identity directly aggregated from a source. | [optional] 
**DatasetId** | **String** | The dataset id associated to the source from which the identity was retrieved. Null for machine identities that were created manually. | [optional] 
**Environment** | **String** | The environment the machine identity belongs to. Null when the environment is not known. | [optional] 
**ExistsOnSource** |  **Enum** [  "TRUE",    "FALSE",    "NOT_APPLICABLE" ] | Indicates whether the machine identity still exists on the source. Manually created machine identities return `FALSE`. | [optional] [readonly] 
**Status** | **String** | Operational status read from stored attributes.status; null when absent. | [optional] 
**Resource** | [**ResourceV2**](resource-v2) |  | [optional] 
**Source** | [**MachineIdentityV2Source**](machine-identity-v2-source) |  | [optional] 
**UserEntitlements** | [**[]UserEntitlementV2**](user-entitlement-v2) | The user entitlements associated to the machine identity. | [optional] 
**BusinessApplicationRefs** | [**[]BusinessApplicationRef**](business-application-ref) | Optional Business Application references associated with this machine identity. Available when Business Applications is enabled for the tenant. On create and patch, at most one reference is allowed and is persisted as a `MANUAL` correlation. When Business Applications is not enabled, this field is null on responses and is rejected (`400`) if supplied on write. | [optional] 
**EffectiveSanctionedStatus** | **SanctionedStatus** | Derived sanctioned status from linked Business Applications; `UNKNOWN` when no refs are present. Available when Business Applications is enabled for the tenant; null when it is not enabled. Read-only on create and patch input. | [optional] [readonly] 
**Risk** | [**MachineIdentityV2Risk**](machine-identity-v2-risk) |  | [optional] 
**EntroId** | **String** | Entro back-reference. Present when Entro enrichment is enabled for the tenant. Null means the identity is not Entro-correlated. Read-only; written only by aggregation. Not returned on older machine-identity versions. | [optional] [readonly] 
**Insights** | **[]String** | Entro insights. Null means not Entro-correlated; an empty array means enriched with no insights. Read-only; written only by aggregation. Filter matches a whole element, not a substring. | [optional] [readonly] 
**SessionCount** | **Int32** | Entro session count. Null means not Entro-correlated and is not the same as 0. Read-only; written only by aggregation. | [optional] [readonly] 
**SuspiciousSessionCount** | **Int32** | Entro suspicious session count. Null means not Entro-correlated and is not the same as 0. Read-only; written only by aggregation. | [optional] [readonly] 
**PendingLifecycleAction** | [**MachineIdentityV2PendingLifecycleAction**](machine-identity-v2-pending-lifecycle-action) |  | [optional] 
**IsPluginInstalled** | **Boolean** | Indicates whether the agent plugin is installed. Null when the value is not known. Read-only; written only by aggregation. | [optional] [readonly] [default to $false]
**Kind** |  **Enum** [  "installation",    "process" ] | The kind of endpoint agent. Set only for AI agents; null for other subtypes and when the source does not report a known kind. | [optional] [readonly] 
**InstalledAt** | **String** | Install time of an `installation` AI agent, in RFC 3339 format, as reported by the source. Null for other agents and subtypes. | [optional] [readonly] 
**StartedAt** | **String** | Start time of a `process` AI agent, in RFC 3339 format, as reported by the source. Null for other agents and subtypes. | [optional] [readonly] 
**LastSeen** | **System.DateTime** | Last time the AI agent was seen on the endpoint, in UTC. Set only for AI agents; null when the source does not report it. | [optional] [readonly] 
**PrivilegeLevel** | **String** | Privilege level of the machine identity. Null when no privilege level is known. | [optional] [readonly] 

## Examples

- Prepare the resource
```powershell
$Machineidentityv2 = Initialize-Machineidentityv2  -Id id12345 `
 -Name aName `
 -Created 2015-05-28T14:07:17Z `
 -Modified 2015-05-28T14:07:17Z `
 -Description Service account for nightly batch jobs `
 -Attributes {"privilegeLevel":"HIGH","region":"APAC"} `
 -ConnectorAttributes {"objectguid":"abc-123"} `
 -ManuallyEdited true `
 -ManuallyCreated true `
 -Owners null `
 -Subtype AI_AGENT `
 -SourceId 6d28b7c1-620c-49c6-b6d5-cbf81eb4b5fa `
 -Uuid f5dd23fe-3414-42b7-bb1c-869400ad7a10 `
 -NativeIdentity abc:123:dddd `
 -DatasetId 8886e5e3-63d0-462f-a195-d98da885b8dc `
 -Environment PRODUCTION `
 -ExistsOnSource TRUE `
 -Status ACTIVE `
 -Resource null `
 -Source null `
 -UserEntitlements null `
 -BusinessApplicationRefs null `
 -EffectiveSanctionedStatus null `
 -Risk null `
 -EntroId 117923dfeaaf4a1ab09b6252ea369e44 `
 -Insights ["Sanctioned Service Access"] `
 -SessionCount 152 `
 -SuspiciousSessionCount 22 `
 -PendingLifecycleAction null `
 -IsPluginInstalled true `
 -Kind installation `
 -InstalledAt 2026-05-01T10:15:30Z `
 -StartedAt 2026-05-01T10:15:30Z `
 -LastSeen 2026-05-02T08:00Z `
 -PrivilegeLevel HIGH
```

- Convert the resource to JSON
```powershell
$Machineidentityv2 | ConvertTo-JSON
```


[[Back to top]](#) 

