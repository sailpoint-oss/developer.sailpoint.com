# SourceSchemasInner

# SourceSchemasInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'CONNECTOR_SCHEMA' ] | Type of object being referenced. | [optional] 
**id** | **str** | Schema ID. | [optional] 
**name** | **str** | Schema's human-readable display name. | [optional] 
**configuration** | **map[string]object** | Extra configuration of the schema, for example the group member attribute of a group schema or the dataset and resource of a resource schema. This is an empty object when the schema has no extra configuration. | [optional] [readonly] 
\}

## Example

```python
from sailpoint.sources.models.source_schemas_inner import SourceSchemasInner

source_schemas_inner = SourceSchemasInner(
type='CONNECTOR_SCHEMA',
id='2c91808568c529c60168cca6f90c1777',
name='MySchema',
configuration={"groupMemberAttribute":"member"}
)

```
[[Back to top]](#) 

