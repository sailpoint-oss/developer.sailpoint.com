# GetTenantContextV1200ResponseInner

# GetTenantContextV1200ResponseInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Key** | **String** | The name of the context key. | [optional] 
**Value** | **String** | The value of the context key. | [optional] 

## Examples

- Prepare the resource
```powershell
$GetTenantContextV1200ResponseInner = Initialize-GetTenantContextV1200ResponseInner  -Key IAS `
 -Value International Accounting Standards
```

- Convert the resource to JSON
```powershell
$GetTenantContextV1200ResponseInner | ConvertTo-JSON
```


[[Back to top]](#) 

