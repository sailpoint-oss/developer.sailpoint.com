# GetPasswordOrgConfigV1401Response

# GetPasswordOrgConfigV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.password_configuration.models.get_password_org_config_v1401_response import GetPasswordOrgConfigV1401Response

get_password_org_config_v1401_response = GetPasswordOrgConfigV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

