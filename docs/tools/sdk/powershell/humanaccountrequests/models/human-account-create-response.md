# HumanAccountCreateResponse

# HumanAccountCreateResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AccountRequestId** | **String** | Id of the tracking task for this request. Use it to read the request status. | [required]

## Examples

- Prepare the resource
```powershell
$HumanAccountCreateResponse = Initialize-HumanAccountCreateResponse  -AccountRequestId 2d81808474683da6017468693c260196
```

- Convert the resource to JSON
```powershell
$HumanAccountCreateResponse | ConvertTo-JSON
```


[[Back to top]](#) 

