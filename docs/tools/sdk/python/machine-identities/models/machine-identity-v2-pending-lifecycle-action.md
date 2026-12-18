# MachineIdentityV2PendingLifecycleAction

# MachineIdentityV2PendingLifecycleAction

The lifecycle action (for example, a block of an AI agent) that is in progress for the machine identity. All fields are null when no lifecycle action is in progress, or when the subtype does not support lifecycle actions.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**request_id** | **str** | ID of the lifecycle action request. | [optional] 
**status** | **str** | Status of the lifecycle action request. | [optional] 
**action** | **str** | The lifecycle action that is in progress. | [optional] 
\}

## Example

```python
from sailpoint.machine_identities.models.machine_identity_v2_pending_lifecycle_action import MachineIdentityV2PendingLifecycleAction

machine_identity_v2_pending_lifecycle_action = MachineIdentityV2PendingLifecycleAction(
request_id='8fc9a1e8-3f17-4a69-983f-bc9ca202f675',
status='PROVISIONING',
action='BLOCK'
)

```
[[Back to top]](#) 

