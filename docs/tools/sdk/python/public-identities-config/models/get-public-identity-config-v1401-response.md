# GetPublicIdentityConfigV1401Response

# GetPublicIdentityConfigV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.public_identities_config.models.get_public_identity_config_v1401_response import GetPublicIdentityConfigV1401Response

get_public_identity_config_v1401_response = GetPublicIdentityConfigV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

