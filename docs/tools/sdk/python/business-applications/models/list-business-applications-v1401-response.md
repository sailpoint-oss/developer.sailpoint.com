# ListBusinessApplicationsV1401Response

# ListBusinessApplicationsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.business_applications.models.list_business_applications_v1401_response import ListBusinessApplicationsV1401Response

list_business_applications_v1401_response = ListBusinessApplicationsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

