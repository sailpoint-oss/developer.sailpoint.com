# StartApplicationDiscoveryV1401Response

# StartApplicationDiscoveryV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.application_discovery.models.start_application_discovery_v1401_response import StartApplicationDiscoveryV1401Response

start_application_discovery_v1401_response = StartApplicationDiscoveryV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

