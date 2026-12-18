# ListIdentityCertificationsV1401Response

# ListIdentityCertificationsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.certifications.models.list_identity_certifications_v1401_response import ListIdentityCertificationsV1401Response

list_identity_certifications_v1401_response = ListIdentityCertificationsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

