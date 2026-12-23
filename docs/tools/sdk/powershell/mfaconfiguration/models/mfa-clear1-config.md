# MfaClear1Config

# MfaClear1Config

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**MfaMethod** | **String** | Mfa method name. Null when the CLEAR1 method was never configured. | [required]
**Enabled** | **Boolean** | If MFA method is enabled. | [optional] [default to $false]
**ApiKey** | **String** | **Secret.** The API key for authenticating requests to the CLEAR1 provider. This field is always required in a PUT request, regardless of whether the MFA method is enabled. Responses mask this value. A GET response contains null when the CLEAR1 method was never configured. | [required]
**KnownUserKeyFlowConfig** | [**Mfaclear1knownuserkeyflowconfig**](mfaclear1knownuserkeyflowconfig) |  | [optional] 
**EstablishIdentityFlowConfig** | [**Mfaclear1establishedidentityflowconfig**](mfaclear1establishedidentityflowconfig) |  | [optional] 

## Examples

- Prepare the resource
```powershell
$MfaClear1Config = Initialize-MfaClear1Config  -MfaMethod clear1 `
 -Enabled true `
 -ApiKey s******O `
 -KnownUserKeyFlowConfig null `
 -EstablishIdentityFlowConfig null
```

- Convert the resource to JSON
```powershell
$MfaClear1Config | ConvertTo-JSON
```


[[Back to top]](#) 

