# JITTicketConfigCreateRequest

# JITTicketConfigCreateRequest

Body for creating a ticket configuration. A row that already uses the same ticketType for the tenant is updated and returned instead of inserting a second row. 

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | Display name of the ticket integration. | [required]
**authentication_type** |  **Enum** [  'BASIC',    'OAUTH' ] | ServiceNow authentication type. | [required]
**integration_type** |  **Enum** [  'SERVICE_NOW_TICKET_LOOKUP' ] | Integration kind. | [required]
**ticket_type** | **str** | ServiceNow ticket type key. The tenant keeps one config per ticket type. | [required]
**connection_type** |  **Enum** [  'SAAS',    'ON_PREM' ] | Where the ServiceNow connection runs. | [required]
**service_now_url** | **str** | Absolute http or https ServiceNow instance URL, including a host. | [required]
**sps_parameter_id** | **str** | Parameter Storage parameter id that holds the ServiceNow credentials. | [required]
**sps_parameter_type** | **str** | Parameter Storage parameter type. Stored on create and preserved by later patches. | [optional] 
**enabled** | **bool** | Integration toggle. Explicit false disables remote ticket lookup. Omit the field to leave the integration active. The service stores true when the field is omitted.  | [optional] [default to True]
\}

## Example

```python
from sailpoint.jit_access.models.jit_ticket_config_create_request import JITTicketConfigCreateRequest

jit_ticket_config_create_request = JITTicketConfigCreateRequest(
name='ServiceNow',
authentication_type='OAUTH',
integration_type='SERVICE_NOW_TICKET_LOOKUP',
ticket_type='incident',
connection_type='SAAS',
service_now_url='https://acme.service-now.com',
sps_parameter_id='param-1',
sps_parameter_type='BASIC',
enabled=True
)

```
[[Back to top]](#) 

