# GetPrivilegeCriteriaConfigV1401Response

# GetPrivilegeCriteriaConfigV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.privilege_criteria_configuration.models.get_privilege_criteria_config_v1401_response import GetPrivilegeCriteriaConfigV1401Response

get_privilege_criteria_config_v1401_response = GetPrivilegeCriteriaConfigV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

