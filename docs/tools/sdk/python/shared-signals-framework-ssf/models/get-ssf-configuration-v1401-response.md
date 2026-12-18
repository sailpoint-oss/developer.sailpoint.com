# GetSSFConfigurationV1401Response

# GetSSFConfigurationV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.shared_signals_framework_ssf.models.get_ssf_configuration_v1401_response import GetSSFConfigurationV1401Response

get_ssf_configuration_v1401_response = GetSSFConfigurationV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

