# GetIdentityAttributeV1404Response

# GetIdentityAttributeV1404Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ErrorName** | **String** | The name of the error. | [optional] 
**ErrorMessage** | **String** | A description of the error. | [optional] 
**TrackingId** | **String** | Unique tracking id for the error. | [optional] 

## Examples

- Prepare the resource
```powershell
$GetIdentityAttributeV1404Response = Initialize-GetIdentityAttributeV1404Response  -ErrorName NotFoundException `
 -ErrorMessage Identity attribute [costCenter] not found `
 -TrackingId c41fcb8b9e8b40bcb30e9e61d49cad0d
```

- Convert the resource to JSON
```powershell
$GetIdentityAttributeV1404Response | ConvertTo-JSON
```


[[Back to top]](#) 

