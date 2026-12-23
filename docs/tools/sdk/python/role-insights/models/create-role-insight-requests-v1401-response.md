# CreateRoleInsightRequestsV1401Response

# CreateRoleInsightRequestsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.role_insights.models.create_role_insight_requests_v1401_response import CreateRoleInsightRequestsV1401Response

create_role_insight_requests_v1401_response = CreateRoleInsightRequestsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

