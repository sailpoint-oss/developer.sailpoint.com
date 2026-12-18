# AuthUserCapabilityDetailsInner

# AuthUserCapabilityDetailsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | ID of the capability. | [optional] 
**LegacyId** | **String** | Legacy ID of the capability. Same as `id` when the capability has no legacy ID. | [optional] 
**Name** | **String** | Display name of the capability, translated when a translation exists. | [optional] 
**Description** | **String** | Description of the capability. | [optional] 

## Examples

- Prepare the resource
```powershell
$AuthUserCapabilityDetailsInner = Initialize-AuthUserCapabilityDetailsInner  -Id ORG_ADMIN `
 -LegacyId ORG_ADMIN `
 -Name Admin `
 -Description Full access to all of Identity Security Cloud.
```

- Convert the resource to JSON
```powershell
$AuthUserCapabilityDetailsInner | ConvertTo-JSON
```


[[Back to top]](#) 

