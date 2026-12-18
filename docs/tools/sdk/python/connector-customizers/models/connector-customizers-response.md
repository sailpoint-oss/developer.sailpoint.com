# ConnectorCustomizersResponse

# ConnectorCustomizersResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Connector customizer ID. | [optional] [readonly] 
**name** | **str** | Connector customizer name. | [optional] 
**image_version** | **int** | Connector customizer image version. Omitted when the customizer has no version yet. | [optional] 
**image_id** | **str** | Connector customizer image ID. Omitted when the customizer has no version yet. | [optional] 
**tenant_id** | **str** | Connector customizer tenant id. | [optional] 
**created** | **datetime** | Date-time when the connector customizer was created | [optional] 
\}

## Example

```python
from sailpoint.connector_customizers.models.connector_customizers_response import ConnectorCustomizersResponse

connector_customizers_response = ConnectorCustomizersResponse(
id='b07dc46a-1498-4de8-bfbb-259a68e70c8a',
name='connector-customizer-name',
image_version=1,
image_id='2c91808568c529c60168cca6f90c1324',
tenant_id='2c91808568c529c60168cca6f90c1324',
created='2024-11-10T23:00:00.123Z'
)

```
[[Back to top]](#) 

