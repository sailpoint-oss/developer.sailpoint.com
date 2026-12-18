# ListEntitlementsV1401Response

# ListEntitlementsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.entitlements.models.list_entitlements_v1401_response import ListEntitlementsV1401Response

list_entitlements_v1401_response = ListEntitlementsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

