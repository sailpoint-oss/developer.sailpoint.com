# PublishCustomUserLevelV1404Response

# PublishCustomUserLevelV1404Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ErrorName** | **String** | The name of the error. | [optional] 
**ErrorMessage** | **String** | A description of the error. | [optional] 
**TrackingId** | **String** | Unique tracking id for the error. | [optional] 

## Examples

- Prepare the resource
```powershell
$PublishCustomUserLevelV1404Response = Initialize-PublishCustomUserLevelV1404Response  -ErrorName NotFoundException `
 -ErrorMessage Could not find user level [6e110911-5984-491b-be74-2707980a46a7] `
 -TrackingId c41fcb8b9e8b40bcb30e9e61d49cad0d
```

- Convert the resource to JSON
```powershell
$PublishCustomUserLevelV1404Response | ConvertTo-JSON
```


[[Back to top]](#) 

