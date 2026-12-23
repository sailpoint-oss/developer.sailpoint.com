# SetLifecycleStateV1401Response

# SetLifecycleStateV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.lifecycle_states.models.set_lifecycle_state_v1401_response import SetLifecycleStateV1401Response

set_lifecycle_state_v1401_response = SetLifecycleStateV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

