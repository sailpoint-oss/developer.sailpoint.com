# GetMFAOktaConfigV1401Response

# GetMFAOktaConfigV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.mfa_configuration.models.get_mfa_okta_config_v1401_response import GetMFAOktaConfigV1401Response

get_mfa_okta_config_v1401_response = GetMFAOktaConfigV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

