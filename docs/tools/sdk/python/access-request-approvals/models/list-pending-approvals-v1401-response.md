# ListPendingApprovalsV1401Response

# ListPendingApprovalsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.access_request_approvals.models.list_pending_approvals_v1401_response import ListPendingApprovalsV1401Response

list_pending_approvals_v1401_response = ListPendingApprovalsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

