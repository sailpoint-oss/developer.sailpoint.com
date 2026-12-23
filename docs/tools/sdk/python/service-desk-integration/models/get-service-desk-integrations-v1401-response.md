# GetServiceDeskIntegrationsV1401Response

# GetServiceDeskIntegrationsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.service_desk_integration.models.get_service_desk_integrations_v1401_response import GetServiceDeskIntegrationsV1401Response

get_service_desk_integrations_v1401_response = GetServiceDeskIntegrationsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

