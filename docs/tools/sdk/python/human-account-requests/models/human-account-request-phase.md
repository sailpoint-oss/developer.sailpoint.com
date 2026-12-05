# HumanAccountRequestPhase

# HumanAccountRequestPhase

One phase of a human account create request.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** |  **Enum** [  'APPROVAL_PHASE',    'PROVISIONING_PHASE' ] | Phase of the request. | [optional] 
**state** |  **Enum** [  'NOT_STARTED',    'PENDING',    'CANCELLED',    'APPROVED',    'AUTO_APPROVED',    'REJECTED',    'EXPIRED',    'PASSED',    'FAILED',    'SKIPPED' ] | State of this phase. | [optional] 
**started** | **datetime** | Date and time this phase started. Null when the phase has not started. | [optional] [readonly] 
**finished** | **datetime** | Date and time this phase finished. Null when the phase has not finished. | [optional] [readonly] 
\}

## Example

```python
from sailpoint.human_account_requests.models.human_account_request_phase import HumanAccountRequestPhase

human_account_request_phase = HumanAccountRequestPhase(
name='APPROVAL_PHASE',
state='APPROVED',
started='2026-11-01T10:16Z',
finished='2026-11-01T11:00Z'
)

```
[[Back to top]](#) 

