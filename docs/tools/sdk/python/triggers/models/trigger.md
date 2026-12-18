# Trigger

# Trigger


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Unique identifier of the trigger. | [required]
**name** | **str** | Trigger Name. | [required]
**type** | **TriggerType** |  | [required]
**description** | **str** | Trigger Description. | [optional] 
**input_schema** | **str** | The JSON schema of the payload that will be sent by the trigger to the subscribed service. | [required]
**example_input** | **map[string]object** | An example of the JSON payload that will be sent by the trigger to the subscribed service. The shape of the payload depends on the trigger; it matches the trigger's `inputSchema`. The per-trigger payloads are documented in the webhooks section of this API (for example, `accessrequestdynamicapprover.yaml`, `identitycreated.yaml`). | [required]
**output_schema** | **str** | The JSON schema of the response that will be sent by the subscribed service to the trigger in response to an event.  This only applies to a trigger type of `REQUEST_RESPONSE`. | [optional] 
**example_output** | **map[string]object** | An example of the JSON payload that will be sent by the subscribed service to the trigger in response to an event. This only applies to a trigger type of `REQUEST_RESPONSE`; it is null for `FIRE_AND_FORGET` triggers. | [optional] 
\}

## Example

```python
from sailpoint.triggers.models.trigger import Trigger

trigger = Trigger(
id='idn:access-request-dynamic-approver',
name='Access Request Dynamic Approver',
type='FIRE_AND_FORGET',
description='Trigger for getting a dynamic approver.',
input_schema='{"definitions":{"record:AccessRequestDynamicApproverInput":{"type":"object","required":["accessRequestId","requestedFor","requestedItems","requestedBy"],"additionalProperties":true,"properties":{"accessRequestId":{"type":"string"},"requestedFor":{"$ref":"#/definitions/record:requestedForIdentityRef"},"requestedItems":{"type":"array","items":{"$ref":"#/definitions/record:requestedObjectRef"}},"requestedBy":{"$ref":"#/definitions/record:requestedByIdentityRef"}}},"record:requestedForIdentityRef":{"type":"object","required":["id","name","type"],"additionalProperties":true,"properties":{"id":{"type":"string"},"name":{"type":"string"},"type":{"type":"string"}}},"record:requestedObjectRef":{"type":"object","optional":["description","comment"],"required":["id","name","type","operation"],"additionalProperties":true,"properties":{"id":{"type":"string"},"name":{"type":"string"},"description":{"oneOf":[{"type":"null"},{"type":"string"}]},"type":{"type":"string"},"operation":{"type":"string"},"comment":{"oneOf":[{"type":"null"},{"type":"string"}]}}},"record:requestedByIdentityRef":{"type":"object","required":["type","id","name"],"additionalProperties":true,"properties":{"type":{"type":"string"},"id":{"type":"string"},"name":{"type":"string"}}}},"$ref":"#/definitions/record:AccessRequestDynamicApproverInput"}',
example_input={"accessRequestId":"4b4d982dddff4267ab12f0f1e72b5a6d","requestedFor":{"type":"IDENTITY","id":"2c4180a46faadee4016fb4e018c20642","name":"Michael Michaels"},"requestedItems":[{"id":"2c91808b6ef1d43e016efba0ce470904","name":"Engineering Access","description":"Engineering Access","type":"ACCESS_PROFILE","operation":"Add","comment":"William needs this access to do his job."}],"requestedBy":{"type":"IDENTITY","id":"2c4180a46faadee4016fb4e018c20648","name":"William Wilson"}},
output_schema='{"definitions":{"record:AccessRequestDynamicApproverOutput":{"type":["null","object"],"required":["id","name","type"],"additionalProperties":true,"properties":{"id":{"type":"string"},"name":{"type":"string"},"type":{"type":"string"}}}},"$ref":"#/definitions/record:AccessRequestDynamicApproverOutput"}',
example_output={"id":"2c91808b6ef1d43e016efba0ce470906","name":"Adam Adams","type":"IDENTITY"}
)

```
[[Back to top]](#) 

