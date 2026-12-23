# ListEntitlementConnectionsV1401Response

# ListEntitlementConnectionsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.entitlement_connections.models.list_entitlement_connections_v1401_response import ListEntitlementConnectionsV1401Response

list_entitlement_connections_v1401_response = ListEntitlementConnectionsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

