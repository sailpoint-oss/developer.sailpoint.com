# MfaDuoConfig

# MfaDuoConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**MfaMethod** | **String** | Mfa method name | [optional] 
**Enabled** | **Boolean** | If MFA method is enabled. | [optional] [default to $false]
**VarHost** | **String** | The server host name or IP address of the MFA provider. | [optional] 
**AccessKey** | **String** | **Secret.** The secret key for authenticating requests to the MFA provider. Responses always mask this value: they show only its first and last character, for example `q******y`. In a PUT request, a masked value keeps the access key that is stored already. If the value is missing, the service generates one. | [optional] 
**IdentityAttribute** | **String** | Optional. The name of the attribute for mapping IdentityNow identity to the MFA provider. | [optional] 
**SecretKey** | **String** | **Secret.** The Duo secret key (skey) of the Duo Web SDK application. Required in a PUT request. Responses always mask this value: they show only its first and last character, for example `1******B`. In a PUT request, a masked value keeps the secret key that is stored already. | [optional] 
**IntegrationKey** | **String** | The Duo integration key (ikey) of the Duo Web SDK application. Required in a PUT request. | [optional] 

## Examples

- Prepare the resource
```powershell
$MfaDuoConfig = Initialize-MfaDuoConfig  -MfaMethod duo-web `
 -Enabled true `
 -VarHost example.com `
 -AccessKey q******y `
 -IdentityAttribute email `
 -SecretKey 1******B `
 -IntegrationKey DI1234567890ABCDEFGH
```

- Convert the resource to JSON
```powershell
$MfaDuoConfig | ConvertTo-JSON
```


[[Back to top]](#) 

