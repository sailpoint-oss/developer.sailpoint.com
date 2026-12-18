# StartEntitlementConnectionConversionV1401Response

# StartEntitlementConnectionConversionV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.jit_activation_convert.models.start_entitlement_connection_conversion_v1401_response import StartEntitlementConnectionConversionV1401Response

start_entitlement_connection_conversion_v1401_response = StartEntitlementConnectionConversionV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

