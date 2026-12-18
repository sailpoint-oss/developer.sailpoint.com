# ListOwnershipCorrelationConfigsV1200Response

# ListOwnershipCorrelationConfigsV1200Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Configs** | [**[]CorrelationConfig**](correlation-config) | The correlation configs of the source resource. | [required]

## Examples

- Prepare the resource
```powershell
$ListOwnershipCorrelationConfigsV1200Response = Initialize-ListOwnershipCorrelationConfigsV1200Response  -Configs null
```

- Convert the resource to JSON
```powershell
$ListOwnershipCorrelationConfigsV1200Response | ConvertTo-JSON
```


[[Back to top]](#) 

