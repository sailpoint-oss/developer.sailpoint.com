# GetAutoWriteSettingsV1401Response

# GetAutoWriteSettingsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.suggested_entitlement_description.models.get_auto_write_settings_v1401_response import GetAutoWriteSettingsV1401Response

get_auto_write_settings_v1401_response = GetAutoWriteSettingsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

