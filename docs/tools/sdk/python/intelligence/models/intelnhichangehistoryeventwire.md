# Intelnhichangehistoryeventwire

# Intelnhichangehistoryeventwire

One audit event recorded for a non-human identity, such as its creation, an update, an owner change, a deletion, or a requested response action. Values the event does not carry are `null`. 

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Unique identifier of the audit event. | [required]
**created** | **datetime** | When the event happened. | [required]
**action** | **str** | Event type, for example `MACHINE_IDENTITY_CREATED`, `MACHINE_IDENTITY_UPDATED`, or `INTEL_NHI_RESPONSE_ACTION_REQUESTED`. | [required]
**name** | **str** | Readable name of the event. | [required]
**operation** | **str** | Operation performed, for example `CREATE`, `UPDATE`, or `REQUEST`. | [required]
**status** | **str** | Outcome of the operation, for example `PASSED` or `SUBMITTED`. | [required]
**actor** | [**IntelnhichangehistoryeventwireActor**](intelnhichangehistoryeventwire-actor) |  | [required]
**attributes** | [**IntelnhichangehistoryeventwireAttributes**](intelnhichangehistoryeventwire-attributes) |  | [required]
\}

## Example

```python
from sailpoint.intelligence.models.intelnhichangehistoryeventwire import Intelnhichangehistoryeventwire

intelnhichangehistoryeventwire = Intelnhichangehistoryeventwire(
id='647081bc-53e3-4150-9a29-69d223ed579e',
created='2026-12-03T20:18:32.106Z',
action='INTEL_NHI_RESPONSE_ACTION_REQUESTED',
name='Request Response Action Submitted',
operation='REQUEST',
status='SUBMITTED',
actor=sailpoint.intelligence.models.intelnhichangehistoryeventwire_actor.Intelnhichangehistoryeventwire_actor(
                    name = 'soc@example.com', ),
attributes=sailpoint.intelligence.models.intelnhichangehistoryeventwire_attributes.Intelnhichangehistoryeventwire_attributes(
                    owner_update_reason = 'MANUAL_OWNER_UPDATE', 
                    source_name = 'CROWDSTRIKE', 
                    action_type = 'DEACTIVATE_AGENT', 
                    reason = 'Confirmed compromise, deactivate the agent.', 
                    external_alert_id = 'CS-ALERT-12345', 
                    request_id = '8fce8b75-115d-48b7-bca6-e1f6f3d87d44', )
)

```
[[Back to top]](#) 

