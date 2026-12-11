# JITActivationCancelResponse

# JITActivationCancelResponse

Accepted cancel result. The workflow id, connection id, and status are always returned. activationId is omitted when the workflow has no JIT-P activation id. startTime is null when the workflow start time cannot be read. 

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Temporal workflow id. The service builds it as JitActivation-\{dashlessTenantId\}#\{connectionId\}.  | [required]
**activation_id** | **str** | JIT-P 1.5 activation id. Omitted when the workflow has none. | [optional] 
**connection_id** | **str** | Connection id from the request. | [required]
**status** |  **Enum** [  'CANCELLED' ] | Status after the cancel signal is accepted. | [required]
**start_time** | **datetime** | Workflow creation time (ISO-8601). Null when it cannot be read. | [optional] 
\}

## Example

```python
from sailpoint.jit_activations.models.jit_activation_cancel_response import JITActivationCancelResponse

jit_activation_cancel_response = JITActivationCancelResponse(
id='JitActivation-6d38a587302a41d1a3b1ffae2c25c960#757fb80390245861e51083a56e4c5bd3',
activation_id='8a9b0c1d-2e3f-4a5b-6c7d-8e9f0a1b2c3d',
connection_id='757fb803-9024-5861-e510-83a56e4c5bd3',
status='CANCELLED',
start_time='2025-10-11T21:23:15Z'
)

```
[[Back to top]](#) 

