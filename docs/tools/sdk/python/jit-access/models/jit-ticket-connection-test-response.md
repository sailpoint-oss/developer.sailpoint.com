# JITTicketConnectionTestResponse

# JITTicketConnectionTestResponse

Result of probing the ServiceNow instance stored on a ticket configuration. HTTP 200 means the probe succeeded. HTTP 502 means the probe failed and still returns this body. 

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**success** | **bool** | True when the connection to the configured ServiceNow instance succeeded. | [required]
**status_code** | **int** | HTTP status returned by ServiceNow or by the OAuth token endpoint. Null when no HTTP response was received, such as a timeout or a missing credential reference.  | [optional] 
**error_message** | **str** | Failure detail. Null when success is true. | [optional] 
\}

## Example

```python
from sailpoint.jit_access.models.jit_ticket_connection_test_response import JITTicketConnectionTestResponse

jit_ticket_connection_test_response = JITTicketConnectionTestResponse(
success=True,
status_code=200,
error_message='User Not Authenticated'
)

```
[[Back to top]](#) 

