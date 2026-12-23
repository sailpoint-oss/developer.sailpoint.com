# SourceConnectionsDtoAccessProfilesInner

# SourceConnectionsDtoAccessProfilesInner

An access profile that uses entitlements of this source.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Access profile ID. | [optional] 
**name** | **str** | Access profile name. | [optional] 
**description** | **str** | Access profile description. | [optional] 
**enabled** | **bool** | True if the access profile is enabled. | [optional] [default to False]
**requestable** | **bool** | True if the access profile can be requested. | [optional] [default to False]
**owner** | **map[string]object** | Reference to the owner identity of the access profile. | [optional] 
**source** | **map[string]object** | Reference to the source of the access profile. | [optional] 
**created** | **datetime** | Date-time when the access profile was created. | [optional] 
**modified** | **datetime** | Date-time when the access profile was last modified. | [optional] 
\}

## Example

```python
from sailpoint.sources.models.source_connections_dto_access_profiles_inner import SourceConnectionsDtoAccessProfilesInner

source_connections_dto_access_profiles_inner = SourceConnectionsDtoAccessProfilesInner(
id='251de6d43a0943159a054a2d5aff915b',
name='Corporate Directory Access',
description='Access to the corporate directory.',
enabled=True,
requestable=False,
owner={"type":"IDENTITY","id":"2c918085840ffd5201841b62859f2d1f","name":"John Doe"},
source={"type":"SOURCE","id":"2c91808779ecf55c0179f11698a03905","name":"Active Directory"},
created='2025-01-14T14:50:51.437243Z',
modified='2025-01-14T15:00:32.490286Z'
)

```
[[Back to top]](#) 

