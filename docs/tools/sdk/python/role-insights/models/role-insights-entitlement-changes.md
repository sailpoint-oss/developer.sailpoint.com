# RoleInsightsEntitlementChanges

# RoleInsightsEntitlementChanges


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | Name of the entitlement | [optional] 
**id** | **str** | Id of the entitlement | [optional] 
**description** | **str** | Description for the entitlement | [optional] 
**attribute** | **str** | Attribute for the entitlement | [optional] 
**value** | **str** | Attribute value for the entitlement | [optional] 
**privilege_level** | **str** | The privilege level of the entitlement. | [optional] 
**source** | **str** | Source or the application for the entitlement | [optional] 
**insight** | [**RoleInsightsInsight**](role-insights-insight) |  | [optional] 
\}

## Example

```python
from sailpoint.role_insights.models.role_insights_entitlement_changes import RoleInsightsEntitlementChanges

role_insights_entitlement_changes = RoleInsightsEntitlementChanges(
name='Administrator',
id='8c190e67-87aa-4ed9-a90b-d9d5344523fb',
description='Full administrative access to IdentityNow',
attribute='assignedGroups',
value='ORG_ADMIN',
privilege_level='HIGH',
source='IdentityNow',
insight=sailpoint.role_insights.models.role_insights_insight.Role Insights Insight(
                    type = 'ADD', 
                    identities_with_access = 850, 
                    identities_impacted = 150, 
                    total_number_of_identities = 1000, 
                    impacted_identity_names = '', )
)

```
[[Back to top]](#) 

