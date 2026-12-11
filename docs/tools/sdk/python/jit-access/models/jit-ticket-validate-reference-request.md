# JITTicketValidateReferenceRequest

# JITTicketValidateReferenceRequest

Checks a Parameter Storage parameter or reference before it is saved on a ticket config. Every field may be omitted. A blank spsParameterId is returned as valid false with HTTP 200. 

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**sps_parameter_id** | **str** | Parameter Storage parameter id to check. Blank or omitted makes the result invalid. | [optional] 
**sps_reference_id** | **str** | Existing Parameter Storage reference id. When set, the service rejects a reference already linked to a ticket config for this tenant. When both this and certificate are set, the service also reads the parameter from Parameter Storage.  | [optional] 
**certificate** | **str** | Certificate used to read the Parameter Storage reference. Used together with spsReferenceId. | [optional] 
\}

## Example

```python
from sailpoint.jit_access.models.jit_ticket_validate_reference_request import JITTicketValidateReferenceRequest

jit_ticket_validate_reference_request = JITTicketValidateReferenceRequest(
sps_parameter_id='param-1',
sps_reference_id='3f2a9c1e-7b44-4d11-9a0e-6c5d8e7f1234',
certificate='pem-certificate'
)

```
[[Back to top]](#) 

