# RoleInsightsRole

# RoleInsightsRole


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | Role name | [optional] 
**id** | **str** | Role id | [optional] 
**description** | **str** | Role description | [optional] 
**owner_name** | **str** | Role owner name | [optional] 
**owner_id** | **str** | Role owner id | [optional] 
**privilege_level** | **str** | The privilege level of the role. | [optional] 
\}

## Example

```python
from sailpoint.role_insights.models.role_insights_role import RoleInsightsRole

role_insights_role = RoleInsightsRole(
name='Software Engineer',
id='1467e61e-f284-439c-ba2d-c6cc11cf0941',
description='Person who develops software',
owner_name='Bob',
owner_id='1467e61e-f284-439c-ba2d-c6cc11cf0941',
privilege_level='HIGH'
)

```
[[Back to top]](#) 

