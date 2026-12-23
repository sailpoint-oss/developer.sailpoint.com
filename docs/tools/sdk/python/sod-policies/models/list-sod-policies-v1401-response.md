# ListSodPoliciesV1401Response

# ListSodPoliciesV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.sod_policies.models.list_sod_policies_v1401_response import ListSodPoliciesV1401Response

list_sod_policies_v1401_response = ListSodPoliciesV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

