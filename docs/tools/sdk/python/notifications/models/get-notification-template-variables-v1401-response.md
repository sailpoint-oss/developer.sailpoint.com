# GetNotificationTemplateVariablesV1401Response

# GetNotificationTemplateVariablesV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.notifications.models.get_notification_template_variables_v1401_response import GetNotificationTemplateVariablesV1401Response

get_notification_template_variables_v1401_response = GetNotificationTemplateVariablesV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

