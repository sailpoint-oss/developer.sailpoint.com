# ListIdentityProfilesV1401Response

# ListIdentityProfilesV1401Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**VarError** | **AnyType** | A message describing the error | [optional] 
**ErrorDescription** | **String** | A longer description of the error, returned by some services. | [optional] 

## Examples

- Prepare the resource
```powershell
$ListIdentityProfilesV1401Response = Initialize-ListIdentityProfilesV1401Response  -VarError JWT validation failed: JWT is expired `
 -ErrorDescription Full authentication is required to access this resource
```

- Convert the resource to JSON
```powershell
$ListIdentityProfilesV1401Response | ConvertTo-JSON
```


[[Back to top]](#) 

