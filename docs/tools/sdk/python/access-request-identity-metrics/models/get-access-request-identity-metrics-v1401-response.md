# GetAccessRequestIdentityMetricsV1401Response

# GetAccessRequestIdentityMetricsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.access_request_identity_metrics.models.get_access_request_identity_metrics_v1401_response import GetAccessRequestIdentityMetricsV1401Response

get_access_request_identity_metrics_v1401_response = GetAccessRequestIdentityMetricsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

