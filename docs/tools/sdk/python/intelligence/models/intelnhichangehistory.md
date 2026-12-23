# Intelnhichangehistory

# Intelnhichangehistory

First page of audit events for a non-human identity, newest first. Either success fields (`items`, optional `totalCount` and `next`) or failure fields (`message`, `reason`), never both. Present on every NHI lookup and not returned for human identities. A failure here does not fail the lookup. 

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**items** | [**[]Intelnhichangehistoryeventwire**](intelnhichangehistoryeventwire) | First page of audit events, up to 10. | [optional] 
**total_count** | **int** | Total number of audit events. Omitted when `items` is empty. | [optional] 
**next** | **str** | URL for the next page of audit events. Omitted when everything fits on this page. | [optional] 
**message** | **str** | Set when audit events could not be loaded. `items`, `totalCount`, and `next` are omitted. | [optional] 
**reason** | **Intelenrichmentfailurereason** |  | [optional] 
\}

## Example

```python
from sailpoint.intelligence.models.intelnhichangehistory import Intelnhichangehistory

intelnhichangehistory = Intelnhichangehistory(
items=[
                    sailpoint.intelligence.models.intelnhichangehistoryeventwire.Intelnhichangehistoryeventwire(
                        id = '647081bc-53e3-4150-9a29-69d223ed579e', 
                        created = '2026-12-03T20:18:32.106Z', 
                        action = 'INTEL_NHI_RESPONSE_ACTION_REQUESTED', 
                        name = 'Request Response Action Submitted', 
                        operation = 'REQUEST', 
                        status = 'SUBMITTED', 
                        actor = sailpoint.intelligence.models.intelnhichangehistoryeventwire_actor.Intelnhichangehistoryeventwire_actor(
                            name = 'soc@example.com', ), 
                        attributes = sailpoint.intelligence.models.intelnhichangehistoryeventwire_attributes.Intelnhichangehistoryeventwire_attributes(
                            owner_update_reason = 'MANUAL_OWNER_UPDATE', 
                            source_name = 'CROWDSTRIKE', 
                            action_type = 'DEACTIVATE_AGENT', 
                            reason = 'Confirmed compromise, deactivate the agent.', 
                            external_alert_id = 'CS-ALERT-12345', 
                            request_id = '8fce8b75-115d-48b7-bca6-e1f6f3d87d44', ), )
                    ],
total_count=25,
next='https://tenant.example.api.cloud.sailpoint.com/intelligence/v1/identities/2c91808874ff91550175097daaec161e/change-history?limit=10&offset=10&count=true',
message='Data temporarily unavailable. Please try again later.',
reason='UPSTREAM_UNAVAILABLE'
)

```
[[Back to top]](#) 

