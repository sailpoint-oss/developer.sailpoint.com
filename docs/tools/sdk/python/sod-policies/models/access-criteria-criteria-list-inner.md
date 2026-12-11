# AccessCriteriaCriteriaListInner

# AccessCriteriaCriteriaListInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'ENTITLEMENT',    'ROLE',    'ACCESS_PROFILE' ] | Type of the propery to which this reference applies to | [optional] 
**id** | **str** | ID of the object to which this reference applies to | [optional] 
**name** | **str** | Human-readable display name of the object to which this reference applies to | [optional] 
\}

## Example

```python
from sailpoint.sod_policies.models.access_criteria_criteria_list_inner import AccessCriteriaCriteriaListInner

access_criteria_criteria_list_inner = AccessCriteriaCriteriaListInner(
type='ENTITLEMENT',
id='2c91808568c529c60168cca6f90c1313',
name='Administrator'
)

```
[[Back to top]](#) 

