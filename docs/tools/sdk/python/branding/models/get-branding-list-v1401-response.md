# GetBrandingListV1401Response

# GetBrandingListV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.branding.models.get_branding_list_v1401_response import GetBrandingListV1401Response

get_branding_list_v1401_response = GetBrandingListV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

