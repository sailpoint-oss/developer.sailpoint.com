# MachineIdentityResponse

# MachineIdentityResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | System-generated unique ID of the Object | [optional] [readonly] 
**Name** | **String** | Name of the Object | [required]
**Created** | **System.DateTime** | Creation date of the Object | [optional] [readonly] 
**Modified** | **System.DateTime** | Last modification date of the Object | [optional] [readonly] 
**NativeIdentity** | **String** | The native identity associated to the machine identity directly aggregated from a source | [required]
**Description** | **String** | Description of machine identity | [optional] 
**Attributes** | **SystemCollectionsHashtable** | A map of custom machine identity attributes | [optional] 
**Subtype** | **String** | The subtype value associated to the machine identity | [required]
**Owners** | [**MachineIdentityDtoOwners**](machine-identity-dto-owners) |  | [optional] 
**SourceId** | **String** | The source id associated to the machine identity | [optional] 
**Uuid** | **String** | The UUID associated to the machine identity directly aggregated from a source. Null for machine identities that were created manually. | [optional] 
**ManuallyEdited** | **Boolean** | Indicates if the machine identity has been manually edited | [optional] [default to $false]
**ManuallyCreated** | **Boolean** | Indicates if the machine identity has been manually created | [optional] [default to $false]
**Source** | **SystemCollectionsHashtable** | The source of the machine identity | [optional] 
**DatasetId** | **String** | The dataset id associated to the source in which the identity was retrieved from. Null for machine identities that were created manually. | [optional] 
**UserEntitlements** | [**[]MachineIdentityResponseUserEntitlements**](machine-identity-response-user-entitlements) | The user entitlements associated to the machine identity | [optional] 
**ExistsOnSource** |  **Enum** [  "TRUE",    "FALSE",    "NOT_APPLICABLE" ] | Indicates whether the machine identity still exists on its source. Manually created machine identities return `FALSE`. | [optional] [readonly] 
**BusinessApplicationRefs** | [**[]BusinessApplicationRef**](business-application-ref) | Business Application references associated with this machine identity. Available when Business Applications is enabled for the tenant; null when it is not enabled. On create and patch, at most one reference is allowed and is persisted as a `MANUAL` correlation. | [optional] 
**EffectiveSanctionedStatus** | **SanctionedStatus** | Derived sanctioned status from linked Business Applications; `UNKNOWN` when no refs are present. Available when Business Applications is enabled for the tenant; null when it is not enabled. | [optional] [readonly] 
**PrivilegeLevel** | **String** | Privilege level of the machine identity. Null when no privilege level is known. | [optional] [readonly] 

## Examples

- Prepare the resource
```powershell
$MachineIdentityResponse = Initialize-MachineIdentityResponse  -Id id12345 `
 -Name aName `
 -Created 2015-05-28T14:07:17Z `
 -Modified 2015-05-28T14:07:17Z `
 -NativeIdentity abc:123:dddd `
 -Description  `
 -Attributes {"Region":"EU"} `
 -Subtype Application `
 -Owners null `
 -SourceId 6d28b7c1-620c-49c6-b6d5-cbf81eb4b5fa `
 -Uuid f5dd23fe-3414-42b7-bb1c-869400ad7a10 `
 -ManuallyEdited true `
 -ManuallyCreated true `
 -Source null `
 -DatasetId 8886e5e3-63d0-462f-a195-d98da885b8dc `
 -UserEntitlements null `
 -ExistsOnSource FALSE `
 -BusinessApplicationRefs null `
 -EffectiveSanctionedStatus null `
 -PrivilegeLevel HIGH
```

- Convert the resource to JSON
```powershell
$MachineIdentityResponse | ConvertTo-JSON
```


[[Back to top]](#) 

