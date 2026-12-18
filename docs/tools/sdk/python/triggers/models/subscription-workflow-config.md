# SubscriptionWorkflowConfig

# SubscriptionWorkflowConfig

Config of a WORKFLOW subscription. It is only present if the WORKFLOW subscription type is used.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**workflow_id** | **str** | ID of the workflow that the trigger invokes. | [required]
\}

## Example

```python
from sailpoint.triggers.models.subscription_workflow_config import SubscriptionWorkflowConfig

subscription_workflow_config = SubscriptionWorkflowConfig(
workflow_id='0e6a1e3a-6b8d-4f4b-9b7c-2c4e8a3f1d2a'
)

```
[[Back to top]](#) 

