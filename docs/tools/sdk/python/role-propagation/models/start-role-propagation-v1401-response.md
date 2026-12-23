# StartRolePropagationV1401Response

# StartRolePropagationV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.role_propagation.models.start_role_propagation_v1401_response import StartRolePropagationV1401Response

start_role_propagation_v1401_response = StartRolePropagationV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

