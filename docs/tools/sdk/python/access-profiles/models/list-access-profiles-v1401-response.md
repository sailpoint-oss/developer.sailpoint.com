# ListAccessProfilesV1401Response

# ListAccessProfilesV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.access_profiles.models.list_access_profiles_v1401_response import ListAccessProfilesV1401Response

list_access_profiles_v1401_response = ListAccessProfilesV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

