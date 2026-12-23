# PrivilegedRecommendationInstance

# PrivilegedRecommendationInstance

An individual entitlement instance within a privileged recommendation group.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | The unique identifier for this entitlement instance. | [optional] 
**entitlement_id** | **str** | The ID of the entitlement. | [optional] 
**entitlement_name** | **str** | The name of the entitlement. | [optional] 
**attribute** | **str** | The entitlement attribute name. | [optional] 
**source_id** | **str** | The ID of the source that owns this entitlement. | [optional] 
**source_name** | **str** | The display name of the source. | [optional] 
**type** | **str** | The entitlement type. | [optional] 
**value** | **str** | The entitlement value or distinguished name. | [optional] 
**status** | **str** | The current review status of this instance. | [optional] 
**privilege_level** | **str** | The currently assigned privilege level, if any. | [optional] 
**description** | **str** | The current description of the entitlement, if one exists. | [optional] 
**recommended_at** | **datetime** | The timestamp when this instance was recommended. | [optional] 
**source_owner_id** | **str** | The ID of the identity that owns the source of the entitlement. | [optional] 
**entitlement_owner_name** | **str** | The name of the owner of the entitlement. It is null when the entitlement has no owner. | [optional] 
\}

## Example

```python
from sailpoint.suggested_entitlement_description.models.privileged_recommendation_instance import PrivilegedRecommendationInstance

privileged_recommendation_instance = PrivilegedRecommendationInstance(
id='d6127d2c-bd62-4217-b187-e4b28f328080',
entitlement_id='22700ab6-4f7c-356c-a107-8c21a3134ccc',
entitlement_name='Domain Admins',
attribute='memberOf',
source_id='2c9180877a7c8e88017a7d1234567890',
source_name='AD Corp',
type='group',
value='CN=Domain Admins,CN=Users,DC=corp,DC=example,DC=com',
status='suggested',
privilege_level='high',
description='Grants full administrative access to the domain.',
recommended_at='2026-03-01T00:00Z',
source_owner_id='58879a6e685b447b9470ba0b56e7a08f',
entitlement_owner_name='Adam Kennedy'
)

```
[[Back to top]](#) 

