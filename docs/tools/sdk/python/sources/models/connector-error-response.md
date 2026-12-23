# ConnectorErrorResponse

# ConnectorErrorResponse

Error body that the connector service returns for some errors, for example when the source does not exist or does not support the operation.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error_name** | **str** | Name of the error. | [optional] 
**error_message** | **str** | Description of the error. | [optional] 
**tracking_id** | **str** | Unique tracking ID of the error. | [optional] 
\}

## Example

```python
from sailpoint.sources.models.connector_error_response import ConnectorErrorResponse

connector_error_response = ConnectorErrorResponse(
error_name='NotFoundException',
error_message='Application with ID or name 2c9180835d191a86015d28455b4a2329 was not found.',
tracking_id='d74eaa19716442758a47acde73a244a8'
)

```
[[Back to top]](#) 

