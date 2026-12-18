# AuthProfile

# AuthProfile

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Tenant** | **String** | Name of the tenant that the Authentication Profile belongs to. | [optional] 
**Id** | **String** | ID of the Authentication Profile. | [optional] 
**Name** | **String** | Authentication Profile name. | [optional] 
**OffNetwork** | **Boolean** | Use it to block access from off network. | [optional] [default to $false]
**UntrustedGeography** | **Boolean** | Use it to block access from untrusted geoographies. | [optional] [default to $false]
**ApplicationId** | **String** | Application ID. | [optional] 
**ApplicationName** | **String** | Application name. | [optional] 
**Type** |  **Enum** [  "BLOCK",    "MFA",    "NON_PTA",    "PTA" ] | Type of the Authentication Profile. | [optional] 
**StrongAuthLogin** | **Boolean** | Use it to enable strong authentication. | [optional] [default to $false]
**AuthConfigs** | [**[]AuthProfileAuthConfigsInner**](auth-profile-auth-configs-inner) | The authentication configurations of the Authentication Profile. Each item has a `type`. The other fields of an item depend on its type. This field cannot be changed with PATCH. | [optional] 

## Examples

- Prepare the resource
```powershell
$AuthProfile = Initialize-AuthProfile  -Tenant test-tenant `
 -Id 2c91808458ae7a4f0158b1bbf8af0628 `
 -Name EndToEnd-Profile `
 -OffNetwork true `
 -UntrustedGeography true `
 -ApplicationId 2c91808458ae7a4f0158b1bbf8af0628 `
 -ApplicationName EndToEnd-Source `
 -Type PTA `
 -StrongAuthLogin true `
 -AuthConfigs [{"type":"PTA","applicationId":"2c91808458ae7a4f0158b1bbf8af0628","applicationName":"EndToEnd-Source"}]
```

- Convert the resource to JSON
```powershell
$AuthProfile | ConvertTo-JSON
```


[[Back to top]](#) 

