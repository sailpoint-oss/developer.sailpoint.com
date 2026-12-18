# ConnectorDetailPrivilegeCriteriaInner

# ConnectorDetailPrivilegeCriteriaInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **str** | The kind of privilege criteria. | [optional] 
**target_action** | **str** | The privilege level to assign when the criteria match. | [optional] 
**version** | **str** | The version of the criteria definition. | [optional] 
**children** | **[]Dict[str, object]** | The criteria conditions. Each condition names a target type, a property, an operator and values. | [optional] 
\}

## Example

```python
from sailpoint.connectors.models.connector_detail_privilege_criteria_inner import ConnectorDetailPrivilegeCriteriaInner

connector_detail_privilege_criteria_inner = ConnectorDetailPrivilegeCriteriaInner(
type='privilege_recommended',
target_action='HIGH',
version='2025-08-06',
children=[{"targetType":"group","operator":"EQUALS","property":"sAMAccountName","values":[{"value":"Domain Admins","description":"Designated administrators of the domain."}]}]
)

```
[[Back to top]](#) 

