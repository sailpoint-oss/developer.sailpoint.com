# GetAccountDeletionRequestsV1401Response

# GetAccountDeletionRequestsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.account_deletion_requests.models.get_account_deletion_requests_v1401_response import GetAccountDeletionRequestsV1401Response

get_account_deletion_requests_v1401_response = GetAccountDeletionRequestsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

