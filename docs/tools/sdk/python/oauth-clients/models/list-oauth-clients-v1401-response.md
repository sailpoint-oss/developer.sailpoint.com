# ListOauthClientsV1401Response

# ListOauthClientsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.oauth_clients.models.list_oauth_clients_v1401_response import ListOauthClientsV1401Response

list_oauth_clients_v1401_response = ListOauthClientsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

