# ListConnectorCustomizersV1401Response

# ListConnectorCustomizersV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.connector_customizers.models.list_connector_customizers_v1401_response import ListConnectorCustomizersV1401Response

list_connector_customizers_v1401_response = ListConnectorCustomizersV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

