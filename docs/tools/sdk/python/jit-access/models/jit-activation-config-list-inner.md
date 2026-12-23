# JITActivationConfigListInner

# JITActivationConfigListInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'policy',    'ticket',    'notification' ] | Config kind. This entry is the policy configuration. | [required]
**config** | [**[]JITNotificationConfig**](jit-notification-config) |  | [required]
\}

## Example

```python
from sailpoint.jit_access.models.jit_activation_config_list_inner import JITActivationConfigListInner

jit_activation_config_list_inner = JITActivationConfigListInner(
type='policy',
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

