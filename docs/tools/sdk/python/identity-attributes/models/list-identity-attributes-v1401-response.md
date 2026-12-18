# ListIdentityAttributesV1401Response

# ListIdentityAttributesV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.identity_attributes.models.list_identity_attributes_v1401_response import ListIdentityAttributesV1401Response

list_identity_attributes_v1401_response = ListIdentityAttributesV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

