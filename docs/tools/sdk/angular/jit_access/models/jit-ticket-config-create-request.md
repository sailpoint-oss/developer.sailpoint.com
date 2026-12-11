# JITTicketConfigCreateRequest

# JITTicketConfigCreateRequest

Import this model from the entry point of its package:

```typescript
import { JITTicketConfigCreateRequest } from '@sailpoint/angular-sdk/jit_access';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | `string` | Display name of the ticket integration. | [default to undefined]
**authenticationType** | `string` | ServiceNow authentication type. | [default to undefined]
**integrationType** | `string` | Integration kind. | [default to undefined]
**ticketType** | `string` | ServiceNow ticket type key. The tenant keeps one config per ticket type. | [default to undefined]
**connectionType** | `string` | Where the ServiceNow connection runs. | [default to undefined]
**serviceNowUrl** | `string` | Absolute http or https ServiceNow instance URL, including a host. | [default to undefined]
**spsParameterId** | `string` | Parameter Storage parameter id that holds the ServiceNow credentials. | [default to undefined]
**spsParameterType** | **(optional)** `string` | Parameter Storage parameter type. Stored on create and preserved by later patches. | [default to undefined]
**enabled** | **(optional)** `boolean` | Integration toggle. Explicit false disables remote ticket lookup. Omit the field to leave the integration active. The service stores true when the field is omitted.  | [default to true]

