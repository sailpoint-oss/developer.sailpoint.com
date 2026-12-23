# GetUsagesByAccountIdV1401Response

# GetUsagesByAccountIdV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.account_usages.models.get_usages_by_account_id_v1401_response import GetUsagesByAccountIdV1401Response

get_usages_by_account_id_v1401_response = GetUsagesByAccountIdV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

