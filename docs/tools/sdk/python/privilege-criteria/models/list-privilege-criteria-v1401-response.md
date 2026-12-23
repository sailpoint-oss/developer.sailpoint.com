# ListPrivilegeCriteriaV1401Response

# ListPrivilegeCriteriaV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.privilege_criteria.models.list_privilege_criteria_v1401_response import ListPrivilegeCriteriaV1401Response

list_privilege_criteria_v1401_response = ListPrivilegeCriteriaV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

