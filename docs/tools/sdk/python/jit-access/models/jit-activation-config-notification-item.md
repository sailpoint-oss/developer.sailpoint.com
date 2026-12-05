# JITActivationConfigNotificationItem

# JITActivationConfigNotificationItem

Notification entry. config is the list of notification rows for the tenant. An empty list is a successful read when no notification config has been stored. Create, get-by-id, and patch return a one-element list. 

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'notification' ] | Config kind. This entry is the notification configuration. | [required]
**config** | [**[]JITNotificationConfig**](jit-notification-config) |  | [required]
\}

## Example

```python
from sailpoint.jit_access.models.jit_activation_config_notification_item import JITActivationConfigNotificationItem

jit_activation_config_notification_item = JITActivationConfigNotificationItem(
type='notification',
config=[
                    sailpoint.jit_access.models.jit_notification_config.JIT Notification Config(
                        id = '8a9b0c1d-2e3f-4a5b-6c7d-8e9f0a1b2c3d', 
                        type = 'notification', 
                        sub_type = 'activationReady', 
                        send_to = ["user","userManager"], 
                        identities = ["2c9180837dfe6949017e208e25967b22"], 
                        governance_groups = ["7c2e1b44-1d0a-4f6e-9b3c-5a8d0e1f2468"], 
                        enabled = True, 
                        created_at = '2026-01-15T18:30Z', 
                        updated_at = '2026-01-15T18:30Z', )
                    ]
)

```
[[Back to top]](#) 

