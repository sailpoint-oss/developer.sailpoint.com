# EntitlementV2

# EntitlementV2

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | The entitlement id | [optional] 
**Name** | **String** | The entitlement name | [optional] 
**Attribute** | **String** | The entitlement attribute name. It can be null for entitlements that have no attribute name. | [optional] 
**Value** | **String** | The value of the entitlement | [optional] 
**SourceSchemaObjectType** | **String** | The object type of the entitlement from the source schema | [optional] 
**Description** | **String** | The description of the entitlement | [optional] 
**PrivilegeLevel** | [**EntitlementPrivilegeLevel**](entitlement-privilege-level) | Privilege level of the entitlement. It is null when no privilege level is set. | [optional] 
**Tags** | **[]String** | List of tags assigned to the entitlement | [optional] 
**CloudGoverned** | **Boolean** | True if the entitlement is cloud governed | [optional] [default to $false]
**Requestable** | **Boolean** | True if the entitlement is able to be directly requested | [optional] [default to $false]
**Owner** | [**EntitlementV2Owner**](entitlement-v2-owner) |  | [optional] 
**ManuallyUpdatedFields** | **map[string]AnyType** | A map of entitlement fields that have been manually updated. The key is the field name in UPPER_SNAKE_CASE format, and the value is true or false to indicate if the field has been updated. | [optional] 
**AccessModelMetadata** | [**EntitlementV2AccessModelMetadata**](entitlement-v2-access-model-metadata) |  | [optional] 
**Created** | **System.DateTime** | Time when the entitlement was created | [optional] 
**Modified** | **System.DateTime** | Time when the entitlement was last modified | [optional] 
**Source** | [**EntitlementV2Source**](entitlement-v2-source) |  | [optional] 
**Attributes** | **map[string]AnyType** | A map of free-form key-value pairs from the source system | [optional] 
**Segments** | **[]String** | List of IDs of segments, if any, to which this Entitlement is assigned. | [optional] 
**DirectPermissions** | [**[]PermissionDTO**](permission-dto) |  | [optional] 

## Examples

- Prepare the resource
```powershell
$EntitlementV2 = Initialize-EntitlementV2  -Id 2c91808874ff91550175097daaec161c `
 -Name Account Payable `
 -Attribute memberOf `
 -Value CN=Account Payable,OU=Finance,DC=xyz company `
 -SourceSchemaObjectType group `
 -Description This entitlement allows users to access the accounts payable module of the organization's financial management system. Users can view, process, and approve invoices, manage vendor relationships, and perform other accounts payable-related tasks. `
 -PrivilegeLevel null `
 -Tags ["tag1","tag2"] `
 -CloudGoverned true `
 -Requestable true `
 -Owner null `
 -ManuallyUpdatedFields {"DISPLAY_NAME":true,"DESCRIPTION":true} `
 -AccessModelMetadata null `
 -Created 2020-10-08T18:33:52.029Z `
 -Modified 2020-10-08T18:33:52.029Z `
 -Source null `
 -Attributes {"fieldName":"fieldValue"} `
 -Segments ["f7b1b8a3-5fed-4fd4-ad29-82014e137e19","29cb6c06-1da8-43ea-8be4-b3125f248f2a"] `
 -DirectPermissions null
```

- Convert the resource to JSON
```powershell
$EntitlementV2 | ConvertTo-JSON
```


[[Back to top]](#) 

