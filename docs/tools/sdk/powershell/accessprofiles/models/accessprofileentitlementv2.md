# Accessprofileentitlementv2

# Accessprofileentitlementv2

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | The entitlement id | [optional] 
**Name** | **String** | The entitlement name | [optional] 
**Attribute** | **String** | The entitlement attribute name | [optional] 
**Value** | **String** | The value of the entitlement | [optional] 
**SourceSchemaObjectType** | **String** | The object type of the entitlement from the source schema | [optional] 
**Description** | **String** | The description of the entitlement | [optional] 
**Privileged** | **Boolean** | True if the entitlement is privileged | [optional] [default to $false]
**CloudGoverned** | **Boolean** | True if the entitlement is cloud governed | [optional] [default to $false]
**Requestable** | **Boolean** | True if the entitlement is able to be directly requested | [optional] [default to $false]
**Owner** | [**EntitlementOwner**](entitlement-owner) |  | [optional] 
**AdditionalOwners** | [**[]AdditionalOwnerRef**](additional-owner-ref) | List of additional owner references beyond the primary owner. Each entry may be an identity (IDENTITY) or a governance group (GOVERNANCE_GROUP). | [optional] 
**ManuallyUpdatedFields** | **map[string]AnyType** | A map of entitlement fields that have been manually updated. The key is the field name in UPPER_SNAKE_CASE format, and the value is true or false to indicate if the field has been updated. | [optional] 
**AccessModelMetadata** | [**EntitlementAccessModelMetadata**](entitlement-access-model-metadata) |  | [optional] 
**Created** | **System.DateTime** | Time when the entitlement was created | [optional] 
**Modified** | **System.DateTime** | Time when the entitlement was last modified | [optional] 
**Source** | [**EntitlementSource**](entitlement-source) |  | [optional] 
**Attributes** | **map[string]AnyType** | A map of free-form key-value pairs from the source system | [optional] 
**Segments** | **[]String** | List of IDs of segments, if any, to which this Entitlement is assigned. | [optional] 
**DirectPermissions** | [**[]PermissionDTO**](permission-dto) |  | [optional] 
**Tags** | **[]String** | List of tags assigned to the entitlement | [optional] 
**PrivilegeLevel** | [**EntitlementPrivilegeLevel**](entitlement-privilege-level) | Privilege level of the entitlement. Read-only. It is null when no privilege level is set. | [optional] [readonly] 
**Jit** | **Boolean** | Indicates whether the entitlement is granted just in time (JIT). Omitted when this information is not available. | [optional] [default to $false]

## Examples

- Prepare the resource
```powershell
$Accessprofileentitlementv2 = Initialize-Accessprofileentitlementv2  -Id 2c91808874ff91550175097daaec161c `
 -Name PayrollControls `
 -Attribute memberOf `
 -Value CN=PayrollControls,OU=Groups,OU=Demo,DC=seri,DC=sailpointdemo,DC=com `
 -SourceSchemaObjectType group `
 -Description Grants the ability to access and manage payroll-related controls and settings within the Corporate Active Directory system. `
 -Privileged true `
 -CloudGoverned true `
 -Requestable true `
 -Owner null `
 -AdditionalOwners null `
 -ManuallyUpdatedFields {DISPLAY_NAME=true, DESCRIPTION=true} `
 -AccessModelMetadata null `
 -Created 2020-10-08T18:33:52.029Z `
 -Modified 2020-10-08T18:33:52.029Z `
 -Source null `
 -Attributes {fieldName=fieldValue} `
 -Segments [f7b1b8a3-5fed-4fd4-ad29-82014e137e19, 29cb6c06-1da8-43ea-8be4-b3125f248f2a] `
 -DirectPermissions null `
 -Tags ["tag1","tag2"] `
 -PrivilegeLevel null `
 -Jit false
```

- Convert the resource to JSON
```powershell
$Accessprofileentitlementv2 | ConvertTo-JSON
```


[[Back to top]](#) 

