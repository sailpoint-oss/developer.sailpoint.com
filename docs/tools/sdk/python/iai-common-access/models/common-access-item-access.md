# CommonAccessItemAccess

# CommonAccessItemAccess


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Common access ID | [optional] 
**type** | **CommonAccessType** |  | [optional] 
**common_access_type** |  **Enum** [  'USER_LABELED',    'ROLE_DISCOVERY',    'EXISTING_NON_OUTLIER',    'EXISTING_OUTLIER',    'FUNCTIONAL_OUTLIER',    'UNSET' ] | How this access item was identified as common access. | [optional] 
**name** | **str** | Common access name | [optional] 
**description** | **str** | Common access description | [optional] 
**owner_name** | **str** | Common access owner name | [optional] 
**owner_id** | **str** | Common access owner ID | [optional] 
\}

## Example

```python
from sailpoint.iai_common_access.models.common_access_item_access import CommonAccessItemAccess

common_access_item_access = CommonAccessItemAccess(
id='',
type='ACCESS_PROFILE',
common_access_type='UNSET',
name='',
description='',
owner_name='',
owner_id=''
)

```
[[Back to top]](#) 

