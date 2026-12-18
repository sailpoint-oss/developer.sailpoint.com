# ParameterStorageParameterOwner

# ParameterStorageParameterOwner

The identity that owns the parameter. The same identity as `ownerId`, with its display name.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | The ID of the owner identity. | [optional] 
**type** | **str** | The type of the owner object. | [optional] 
**name** | **str** | The name of the owner identity. | [optional] 
**deleted** | **bool** | Whether the owner identity was deleted. | [optional] [default to False]
\}

## Example

```python
from sailpoint.parameter_storage.models.parameter_storage_parameter_owner import ParameterStorageParameterOwner

parameter_storage_parameter_owner = ParameterStorageParameterOwner(
id='c0b4568a4fe7458c434ee77d1fbt156b',
type='IDENTITY',
name='john.doe',
deleted=False
)

```
[[Back to top]](#) 

