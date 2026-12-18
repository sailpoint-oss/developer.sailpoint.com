# NativeChangeDetectionConfig

# NativeChangeDetectionConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Enabled** | **Boolean** | A flag indicating if Native Change Detection is enabled for a source. | [optional] [default to $false]
**Operations** | **[]String** | Operation types for which Native Change Detection is enabled for a source. | [optional] 
**CaseSensitive** | **Boolean** | A flag indicating that attribute values are compared case-sensitively when Native Change Detection looks for changes. | [optional] [default to $true]
**AllEntitlements** | **Boolean** | A flag indicating that all entitlements participate in Native Change Detection. | [optional] [default to $false]
**AllNonEntitlementAttributes** | **Boolean** | A flag indicating that all non-entitlement account attributes participate in Native Change Detection. | [optional] [default to $false]
**SelectedEntitlements** | **[]String** | If allEntitlements flag is off this field lists entitlements that participate in Native Change Detection. | [optional] 
**SelectedNonEntitlementAttributes** | **[]String** | If allNonEntitlementAttributes flag is off this field lists non-entitlement account attributes that participate in Native Change Detection. | [optional] 

## Examples

- Prepare the resource
```powershell
$NativeChangeDetectionConfig = Initialize-NativeChangeDetectionConfig  -Enabled true `
 -Operations ["ACCOUNT_UPDATED","ACCOUNT_DELETED"] `
 -CaseSensitive true `
 -AllEntitlements false `
 -AllNonEntitlementAttributes false `
 -SelectedEntitlements ["memberOf","memberOfSharedMailbox"] `
 -SelectedNonEntitlementAttributes ["lastName","phoneNumber","objectType","servicePrincipalName"]
```

- Convert the resource to JSON
```powershell
$NativeChangeDetectionConfig | ConvertTo-JSON
```


[[Back to top]](#) 

