# GetTenantContextV1401Response

# GetTenantContextV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.tenant_context.models.get_tenant_context_v1401_response import GetTenantContextV1401Response

get_tenant_context_v1401_response = GetTenantContextV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

