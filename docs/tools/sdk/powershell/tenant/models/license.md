# License

# License

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**LicenseId** | **String** | Name of the license | [optional] 
**LegacyFeatureName** | **String** | Legacy name of the license | [optional] 
**TierId** | **String** | Identifier of the license tier. Present only for licenses that have a tier. | [optional] 

## Examples

- Prepare the resource
```powershell
$License = Initialize-License  -LicenseId idn:access-request `
 -LegacyFeatureName ACCESS_REQUEST `
 -TierId idn:saas-workflows-atlasent
```

- Convert the resource to JSON
```powershell
$License | ConvertTo-JSON
```


[[Back to top]](#) 

