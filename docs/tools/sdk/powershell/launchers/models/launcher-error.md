# LauncherError

# LauncherError

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**DetailCode** | **String** | Fine-grained error code that gives more detail about the error. | [optional] 
**TrackingId** | **String** | Unique tracking id for the error. | [optional] 
**StatusCode** | **Int32** | The HTTP status code of the response. | [optional] 
**Messages** | [**[]ErrorMessageDto**](error-message-dto) | Generic localized reason for the error. | [optional] 

## Examples

- Prepare the resource
```powershell
$LauncherError = Initialize-LauncherError  -DetailCode request is invalid: Bad Request `
 -TrackingId e7eab60924f64aa284175b9fa3309599 `
 -StatusCode 400 `
 -Messages null
```

- Convert the resource to JSON
```powershell
$LauncherError | ConvertTo-JSON
```


[[Back to top]](#) 

