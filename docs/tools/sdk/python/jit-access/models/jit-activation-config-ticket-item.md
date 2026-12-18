# JITActivationConfigTicketItem

# JITActivationConfigTicketItem

Ticket entry. config is the list of ticket rows for the tenant. An empty list is a successful read when no ticket config has been stored. Create, get-by-id, and patch return a one-element list. 

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'ticket' ] | Config kind. This entry is the ticket configuration. | [required]
**config** | [**[]JITTicketConfig**](jit-ticket-config) |  | [required]
\}

## Example

```python
from sailpoint.jit_access.models.jit_activation_config_ticket_item import JITActivationConfigTicketItem

jit_activation_config_ticket_item = JITActivationConfigTicketItem(
type='ticket',
config=[
                    sailpoint.jit_access.models.jit_ticket_config.JIT Ticket Config(
                        id = '6d38a587-302a-41d1-a3b1-ffae2c25c960', 
                        type = 'TICKET', 
                        authentication_type = 'OAUTH', 
                        name = 'ServiceNow', 
                        integration_type = 'SERVICE_NOW_TICKET_LOOKUP', 
                        ticket_type = 'incident', 
                        connection_type = 'SAAS', 
                        service_now_url = 'https://acme.service-now.com', 
                        sps_parameter_id = 'param-1', 
                        sps_parameter_type = 'BASIC', 
                        sps_reference_id = '3f2a9c1e-7b44-4d11-9a0e-6c5d8e7f1234', 
                        enabled = True, 
                        created_at = '2026-01-15T18:30Z', 
                        updated_at = '2026-01-15T18:30Z', )
                    ]
)

```
[[Back to top]](#) 

