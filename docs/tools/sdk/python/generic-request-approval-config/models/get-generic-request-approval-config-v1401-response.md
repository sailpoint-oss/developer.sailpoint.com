# GetGenericRequestApprovalConfigV1401Response

# GetGenericRequestApprovalConfigV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.generic_request_approval_config.models.get_generic_request_approval_config_v1401_response import GetGenericRequestApprovalConfigV1401Response

get_generic_request_approval_config_v1401_response = GetGenericRequestApprovalConfigV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

