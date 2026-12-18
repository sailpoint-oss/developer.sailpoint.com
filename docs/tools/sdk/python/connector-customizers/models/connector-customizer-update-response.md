# ConnectorCustomizerUpdateResponse

# ConnectorCustomizerUpdateResponse

ConnectorCustomizerUpdateResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | the ID of connector customizer. | [optional] 
**name** | **str** | name of the connector customizer. | [optional] 
**tenant_id** | **str** | Connector customizer tenant id. | [optional] 
**created** | **datetime** | Date-time when the connector customizer was created. | [optional] 
**image_version** | **int** | Connector customizer image version. Omitted when the customizer has no version yet. | [optional] 
**image_id** | **str** | Connector customizer image ID. Omitted when the customizer has no version yet. | [optional] 
\}

## Example

```python
from sailpoint.connector_customizers.models.connector_customizer_update_response import ConnectorCustomizerUpdateResponse

connector_customizer_update_response = ConnectorCustomizerUpdateResponse(
id='b07dc46a-1498-4de8-bfbb-259a68e70c8a',
name='connector-customizer-name',
tenant_id='2c91808568c529c60168cca6f90c1324',
created='2024-11-10T23:00:00.123Z',
image_version=1,
image_id='2c91808568c529c60168cca6f90c1324'
)

```
[[Back to top]](#) 

