# HumanAccountCreateRequest

# HumanAccountCreateRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**IdentityId** | **String** | Id of the identity the account is requested for. | [required]
**SubtypeId** | **String** | Id of the HUMAN account subtype of the account. Account creation must be enabled on this subtype. | [required]
**FormId** | **String** | Id of the form the user filled in. Omit this when the request has no form. | [optional] 
**UserInput** | **map[string]AnyType** | Input collected from the user through the form. | [optional] 

## Examples

- Prepare the resource
```powershell
$HumanAccountCreateRequest = Initialize-HumanAccountCreateRequest  -IdentityId 2c91808568c529c60168cca6f90c1313 `
 -SubtypeId 38453251-6be2-5f8f-df93-5ce19e295838 `
 -FormId f5dd23fe-3414-42b7-bb1c-869400ad7a10 `
 -UserInput {"department":"Engineering","location":"Austin"}
```

- Convert the resource to JSON
```powershell
$HumanAccountCreateRequest | ConvertTo-JSON
```


[[Back to top]](#) 

