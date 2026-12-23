# ListPersonalAccessTokensV1401Response

# ListPersonalAccessTokensV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.personal_access_tokens.models.list_personal_access_tokens_v1401_response import ListPersonalAccessTokensV1401Response

list_personal_access_tokens_v1401_response = ListPersonalAccessTokensV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

