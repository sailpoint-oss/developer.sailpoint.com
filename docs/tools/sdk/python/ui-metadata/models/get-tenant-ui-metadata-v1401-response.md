# GetTenantUiMetadataV1401Response

# GetTenantUiMetadataV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.ui_metadata.models.get_tenant_ui_metadata_v1401_response import GetTenantUiMetadataV1401Response

get_tenant_ui_metadata_v1401_response = GetTenantUiMetadataV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

