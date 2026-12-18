# StartLauncherV1401Response

# StartLauncherV1401Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**VarError** | **String** | A message describing the error. Returned when the token is missing or not valid. | [optional] 
**DetailCode** | **String** | Fine-grained error code that gives more detail about the error. | [optional] 
**TrackingId** | **String** | Unique tracking id for the error. | [optional] 
**StatusCode** | **Int32** | The HTTP status code of the response. | [optional] 
**Messages** | [**[]ErrorMessageDto**](error-message-dto) | Generic localized reason for the error. | [optional] 

## Examples

- Prepare the resource
```powershell
$StartLauncherV1401Response = Initialize-StartLauncherV1401Response  -VarError JWT validation failed: JWT is expired `
 -DetailCode unauthorized: Unauthorized `
 -TrackingId e7eab60924f64aa284175b9fa3309599 `
 -StatusCode 401 `
 -Messages null
```

- Convert the resource to JSON
```powershell
$StartLauncherV1401Response | ConvertTo-JSON
```


[[Back to top]](#) 

