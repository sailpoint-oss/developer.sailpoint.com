# ConnectorErrorResponse

# ConnectorErrorResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ErrorName** | **String** | Name of the error. | [optional] 
**ErrorMessage** | **String** | Description of the error. | [optional] 
**TrackingId** | **String** | Unique tracking ID of the error. | [optional] 

## Examples

- Prepare the resource
```powershell
$ConnectorErrorResponse = Initialize-ConnectorErrorResponse  -ErrorName NotFoundException `
 -ErrorMessage Application with ID or name 2c9180835d191a86015d28455b4a2329 was not found. `
 -TrackingId d74eaa19716442758a47acde73a244a8
```

- Convert the resource to JSON
```powershell
$ConnectorErrorResponse | ConvertTo-JSON
```


[[Back to top]](#) 

