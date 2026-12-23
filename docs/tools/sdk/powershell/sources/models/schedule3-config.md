# Schedule3Config

# Schedule3Config

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**DatasetIds** | **[]String** | IDs of the datasets that the scheduled aggregation covers. | [optional] 

## Examples

- Prepare the resource
```powershell
$Schedule3Config = Initialize-Schedule3Config  -DatasetIds []
```

- Convert the resource to JSON
```powershell
$Schedule3Config | ConvertTo-JSON
```


[[Back to top]](#) 

