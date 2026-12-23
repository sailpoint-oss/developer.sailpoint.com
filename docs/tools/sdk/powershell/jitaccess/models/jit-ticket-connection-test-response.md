# JITTicketConnectionTestResponse

# JITTicketConnectionTestResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Success** | **Boolean** | True when the connection to the configured ServiceNow instance succeeded. | [required]
**StatusCode** | **Int32** | HTTP status returned by ServiceNow or by the OAuth token endpoint. Null when no HTTP response was received, such as a timeout or a missing credential reference.  | [optional] 
**ErrorMessage** | **String** | Failure detail. Null when success is true. | [optional] 

## Examples

- Prepare the resource
```powershell
$JITTicketConnectionTestResponse = Initialize-JITTicketConnectionTestResponse  -Success true `
 -StatusCode 200 `
 -ErrorMessage User Not Authenticated
```

- Convert the resource to JSON
```powershell
$JITTicketConnectionTestResponse | ConvertTo-JSON
```


[[Back to top]](#) 

