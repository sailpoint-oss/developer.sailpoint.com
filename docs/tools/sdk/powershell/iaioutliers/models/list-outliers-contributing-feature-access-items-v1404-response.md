# ListOutliersContributingFeatureAccessItemsV1404Response

# ListOutliersContributingFeatureAccessItemsV1404Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ErrorName** | **String** | The name of the error. | [optional] 
**ErrorMessage** | **String** | A description of the error. | [optional] 
**TrackingId** | **String** | Unique tracking id for the error. | [optional] 

## Examples

- Prepare the resource
```powershell
$ListOutliersContributingFeatureAccessItemsV1404Response = Initialize-ListOutliersContributingFeatureAccessItemsV1404Response  -ErrorName NotFoundException `
 -ErrorMessage RESTEASY003870 Unable to extract parameter from http request `
 -TrackingId e7eab60924f64aa284175b9fa3309599
```

- Convert the resource to JSON
```powershell
$ListOutliersContributingFeatureAccessItemsV1404Response | ConvertTo-JSON
```


[[Back to top]](#) 

