# TestSourceConnectionV1400Response

# TestSourceConnectionV1400Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**DetailCode** | **String** | Fine-grained error code providing more detail of the error. | [optional] 
**TrackingId** | **String** | Unique tracking ID of the error. | [optional] 
**Messages** | [**[]ErrorMessageDto**](error-message-dto) | Generic localized reason for error | [optional] 
**Causes** | [**[]ErrorMessageDto**](error-message-dto) | Plain-text descriptive reasons to provide additional detail to the text provided in the messages field | [optional] 
**ErrorName** | **String** | Name of the error. | [optional] 
**ErrorMessage** | **String** | Description of the error. | [optional] 

## Examples

- Prepare the resource
```powershell
$TestSourceConnectionV1400Response = Initialize-TestSourceConnectionV1400Response  -DetailCode 400.1 Bad Request Content `
 -TrackingId d74eaa19716442758a47acde73a244a8 `
 -Messages null `
 -Causes null `
 -ErrorName NotFoundException `
 -ErrorMessage Application with ID or name 2c9180835d191a86015d28455b4a2329 was not found.
```

- Convert the resource to JSON
```powershell
$TestSourceConnectionV1400Response | ConvertTo-JSON
```


[[Back to top]](#) 

