# CreateHumanAccountRequestV1401Response

# CreateHumanAccountRequestV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.human_account_requests.models.create_human_account_request_v1401_response import CreateHumanAccountRequestV1401Response

create_human_account_request_v1401_response = CreateHumanAccountRequestV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

