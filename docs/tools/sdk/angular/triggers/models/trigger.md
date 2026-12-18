# Trigger

# Trigger

Import this model from the entry point of its package:

```typescript
import { Trigger } from '@sailpoint/angular-sdk/triggers';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | `string` | Unique identifier of the trigger. | [default to undefined]
**name** | `string` | Trigger Name. | [default to undefined]
**type** | `TriggerType` |  | [default to undefined]
**description** | **(optional)** `string` | Trigger Description. | [default to undefined]
**inputSchema** | `string` | The JSON schema of the payload that will be sent by the trigger to the subscribed service. | [default to undefined]
**exampleInput** |  | An example of the JSON payload that will be sent by the trigger to the subscribed service. The shape of the payload depends on the trigger; it matches the trigger\'s `inputSchema`. The per-trigger payloads are documented in the webhooks section of this API (for example, `accessrequestdynamicapprover.yaml`, `identitycreated.yaml`). | [default to undefined]
**outputSchema** | **(optional)** `string` | The JSON schema of the response that will be sent by the subscribed service to the trigger in response to an event.  This only applies to a trigger type of `REQUEST_RESPONSE`. | [default to undefined]
**exampleOutput** | **(optional)**  | An example of the JSON payload that will be sent by the subscribed service to the trigger in response to an event. This only applies to a trigger type of `REQUEST_RESPONSE`; it is null for `FIRE_AND_FORGET` triggers. | [default to undefined]

