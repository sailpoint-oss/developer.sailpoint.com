# GetRoleMiningSessionsV1401Response

# GetRoleMiningSessionsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.iai_role_mining.models.get_role_mining_sessions_v1401_response import GetRoleMiningSessionsV1401Response

get_role_mining_sessions_v1401_response = GetRoleMiningSessionsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

