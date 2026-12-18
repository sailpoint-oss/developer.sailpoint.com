# ConnectorDetailDatasetsInner

# ConnectorDetailDatasetsInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | The dataset ID. | [optional] 
**name** | **str** | The dataset name. | [optional] 
**type** | **str** | The dataset type. | [optional] 
**display_attribute** | **str** | The attribute used as the display name. | [optional] 
**identity_attribute** | **str** | The attribute used as the unique identity. | [optional] 
**group_attribute** | **str** | The attribute that holds group membership. | [optional] 
**attribute_references** | **map[string]object** | References from attributes of this dataset to other datasets, by attribute name. | [optional] 
**var_schema** | **map[string]object** | The JSON schema of the dataset. | [optional] 
\}

## Example

```python
from sailpoint.connectors.models.connector_detail_datasets_inner import ConnectorDetailDatasetsInner

connector_detail_datasets_inner = ConnectorDetailDatasetsInner(
id='accounts',
name='Accounts',
type='account',
display_attribute='displayName',
identity_attribute='id',
group_attribute='groups',
attribute_references={"manager":"users"},
var_schema={"type":"object"}
)

```
[[Back to top]](#) 

