# CreateReminderEscalationTenantConfigV1401Response

# CreateReminderEscalationTenantConfigV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.reminder_escalations.models.create_reminder_escalation_tenant_config_v1401_response import CreateReminderEscalationTenantConfigV1401Response

create_reminder_escalation_tenant_config_v1401_response = CreateReminderEscalationTenantConfigV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

