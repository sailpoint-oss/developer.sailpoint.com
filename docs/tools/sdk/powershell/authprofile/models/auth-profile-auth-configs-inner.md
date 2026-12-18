# AuthProfileAuthConfigsInner

# AuthProfileAuthConfigsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** |  **Enum** [  "BLOCK",    "MFA",    "NON_PTA",    "PTA" ] | Type of the authentication configuration. | [optional] [readonly] 
**OffNetwork** | **Boolean** | Only for type `BLOCK`. Blocks access from off network. | [optional] [default to $false]
**UntrustedGeography** | **Boolean** | Only for type `BLOCK`. Blocks access from untrusted geographies. | [optional] [default to $false]
**StrongAuthLogin** | **Boolean** | Only for type `MFA`. Enables strong authentication. | [optional] [default to $false]
**ApplicationId** | **String** | Only for type `PTA`. ID of the source that is used for pass-through authentication. | [optional] 
**ApplicationName** | **String** | Only for type `PTA`. Name of the source that is used for pass-through authentication. | [optional] 
**PublicKey** | **String** | Only for type `PTA`. The public key of the pass-through authentication source, in PEM format. Present only when the source has a public key. | [optional] 

## Examples

- Prepare the resource
```powershell
$AuthProfileAuthConfigsInner = Initialize-AuthProfileAuthConfigsInner  -Type PTA `
 -OffNetwork false `
 -UntrustedGeography false `
 -StrongAuthLogin false `
 -ApplicationId 2c91808458ae7a4f0158b1bbf8af0628 `
 -ApplicationName EndToEnd-Source `
 -PublicKey -----BEGIN PUBLIC KEY-----MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA1w8cMgOCr3330mxZw7gO-----END PUBLIC KEY-----
```

- Convert the resource to JSON
```powershell
$AuthProfileAuthConfigsInner | ConvertTo-JSON
```


[[Back to top]](#) 

