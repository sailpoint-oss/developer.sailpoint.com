# JITActivationConfigPolicyItem

# JITActivationConfigPolicyItem

Policy entry in the JIT activation config list. config is the policy object, not an array.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'policy' ] | Config kind. This entry is the policy configuration. | [required]
**config** | [**JITActivationConfigResponse**](jit-activation-config-response) |  | [required]
\}

## Example

```python
from sailpoint.jit_access.models.jit_activation_config_policy_item import JITActivationConfigPolicyItem

jit_activation_config_policy_item = JITActivationConfigPolicyItem(
type='policy',
config=sailpoint.jit_access.models.jit_activation_config_response.JITActivationConfigResponse(
                    id = '6d38a587-302a-41d1-a3b1-ffae2c25c960', 
                    entitlement_ids = ["ae735f40-4de9-4163-801d-4a1444e59d35","38439bbc-264b-447b-acac-a182a466b0e9"], 
                    max_activation_period_mins = 120, 
                    max_activation_period_extension_mins = 30, 
                    default_max_activation_period_mins = 60, 
                    default_max_activation_period_extension_mins = 15, 
                    notification_recipients = ["owner@example.com"], 
                    notification_template = 'jit-activation-default', 
                    apply_to_future_assignments = True, )
)

```
[[Back to top]](#) 

