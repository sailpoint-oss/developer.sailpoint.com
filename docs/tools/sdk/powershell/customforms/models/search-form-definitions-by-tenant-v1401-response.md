# SearchFormDefinitionsByTenantV1401Response

# SearchFormDefinitionsByTenantV1401Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**VarError** | **String** | A message describing the error. Returned by the API gateway. | [optional] 
**DetailCode** | **String** |  | [optional] 
**Messages** | [**[]ErrorMessage**](error-message) |  | [optional] 
**StatusCode** | **Int64** |  | [optional] 
**TrackingId** | **String** |  | [optional] 

## Examples

- Prepare the resource
```powershell
$SearchFormDefinitionsByTenantV1401Response = Initialize-SearchFormDefinitionsByTenantV1401Response  -VarError JWT validation failed: JWT is expired `
 -DetailCode null `
 -Messages null `
 -StatusCode null `
 -TrackingId null
```

- Convert the resource to JSON
```powershell
$SearchFormDefinitionsByTenantV1401Response | ConvertTo-JSON
```


[[Back to top]](#) 

