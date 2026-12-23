# JITTicketConfig

# JITTicketConfig

Import this model from the entry point of its package:

```typescript
import { JITTicketConfig } from '@sailpoint/angular-sdk/jit_access';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | `string` | Ticket configuration id. | [default to undefined]
**type** | `string` | Record type stored on the ticket config. New rows use TICKET. | [default to undefined]
**authenticationType** | **(optional)** `string` | ServiceNow authentication type. Create and update accept BASIC or OAUTH. | [default to undefined]
**name** | **(optional)** `string` | Display name of the ticket integration. | [default to undefined]
**integrationType** | **(optional)** `string` | Integration kind. Create and update accept SERVICE_NOW_TICKET_LOOKUP. | [default to undefined]
**ticketType** | **(optional)** `string` | ServiceNow ticket type key, such as incident. One row per ticket type is kept for the tenant. | [default to undefined]
**connectionType** | **(optional)** `string` | Where the ServiceNow connection runs. Create and update accept SAAS or ON_PREM. | [default to undefined]
**serviceNowUrl** | **(optional)** `string` | Absolute http or https ServiceNow instance URL, including a host. | [default to undefined]
**spsParameterId** | **(optional)** `string` | Parameter Storage parameter id that holds the ServiceNow credentials. | [default to undefined]
**spsParameterType** | **(optional)** `string` | Parameter Storage parameter type supplied at create. Patch cannot change this field. | [default to undefined]
**spsReferenceId** | **(optional)** `string` | Parameter Storage reference id created for this ticket config. Not accepted on create. | [default to undefined]
**enabled** | **(optional)** `boolean` | Integration toggle. Explicit false disables remote ticket lookup. True leaves the integration active. A stored row with no value is returned as true.  | [default to true]
**createdAt** | **(optional)** `string` | Time the row was created (ISO-8601). | [default to undefined]
**updatedAt** | **(optional)** `string` | Time the row was last updated (ISO-8601). | [default to undefined]

