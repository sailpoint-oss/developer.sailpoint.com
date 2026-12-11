# JITTicketConfig

# JITTicketConfig

One ServiceNow ticket-lookup configuration row.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Ticket configuration id. | [required]
**type** | **str** | Record type stored on the ticket config. New rows use TICKET. | [required]
**authentication_type** | **str** | ServiceNow authentication type. Create and update accept BASIC or OAUTH. | [optional] 
**name** | **str** | Display name of the ticket integration. | [optional] 
**integration_type** | **str** | Integration kind. Create and update accept SERVICE_NOW_TICKET_LOOKUP. | [optional] 
**ticket_type** | **str** | ServiceNow ticket type key, such as incident. One row per ticket type is kept for the tenant. | [optional] 
**connection_type** | **str** | Where the ServiceNow connection runs. Create and update accept SAAS or ON_PREM. | [optional] 
**service_now_url** | **str** | Absolute http or https ServiceNow instance URL, including a host. | [optional] 
**sps_parameter_id** | **str** | Parameter Storage parameter id that holds the ServiceNow credentials. | [optional] 
**sps_parameter_type** | **str** | Parameter Storage parameter type supplied at create. Patch cannot change this field. | [optional] 
**sps_reference_id** | **str** | Parameter Storage reference id created for this ticket config. Not accepted on create. | [optional] 
**enabled** | **bool** | Integration toggle. Explicit false disables remote ticket lookup. True leaves the integration active. A stored row with no value is returned as true.  | [optional] [default to True]
**created_at** | **datetime** | Time the row was created (ISO-8601). | [optional] 
**updated_at** | **datetime** | Time the row was last updated (ISO-8601). | [optional] 
\}

## Example

```python
from sailpoint.jit_access.models.jit_ticket_config import JITTicketConfig

jit_ticket_config = JITTicketConfig(
id='6d38a587-302a-41d1-a3b1-ffae2c25c960',
type='TICKET',
authentication_type='OAUTH',
name='ServiceNow',
integration_type='SERVICE_NOW_TICKET_LOOKUP',
ticket_type='incident',
connection_type='SAAS',
service_now_url='https://acme.service-now.com',
sps_parameter_id='param-1',
sps_parameter_type='BASIC',
sps_reference_id='3f2a9c1e-7b44-4d11-9a0e-6c5d8e7f1234',
enabled=True,
created_at='2026-01-15T18:30Z',
updated_at='2026-01-15T18:30Z'
)

```
[[Back to top]](#) 

