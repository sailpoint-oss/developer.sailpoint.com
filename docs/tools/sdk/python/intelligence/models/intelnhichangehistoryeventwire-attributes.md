# IntelnhichangehistoryeventwireAttributes

# IntelnhichangehistoryeventwireAttributes

Event details. Always present. Each value is `null` when the event does not carry it.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**owner_update_reason** | **str** | Why the owners changed. Set on owner changes only. | [required]
**source_name** | **str** | On a response action, the security product that raised the alert, for example `CROWDSTRIKE`. On an AI agent's creation, aggregation, or deletion, the name of the agent's source.  | [required]
**action_type** | **str** | Response action that was requested. Set on response actions only. | [required]
**reason** | **str** | Reason given for the response action. Set on response actions only. | [required]
**external_alert_id** | **str** | Alert identifier in the security product that raised the alert. Set on response actions only. | [required]
**request_id** | **str** | Identifier of the response action request. Use it with the response action status endpoint. Set on response actions only. | [required]
\}

## Example

```python
from sailpoint.intelligence.models.intelnhichangehistoryeventwire_attributes import IntelnhichangehistoryeventwireAttributes

intelnhichangehistoryeventwire_attributes = IntelnhichangehistoryeventwireAttributes(
owner_update_reason='MANUAL_OWNER_UPDATE',
source_name='CROWDSTRIKE',
action_type='DEACTIVATE_AGENT',
reason='Confirmed compromise, deactivate the agent.',
external_alert_id='CS-ALERT-12345',
request_id='8fce8b75-115d-48b7-bca6-e1f6f3d87d44'
)

```
[[Back to top]](#) 

