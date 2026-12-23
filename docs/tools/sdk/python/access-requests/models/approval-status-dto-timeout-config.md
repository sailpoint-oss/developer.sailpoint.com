# ApprovalStatusDtoTimeoutConfig

# ApprovalStatusDtoTimeoutConfig

Timeout configuration of the approval step, when the approval is handled by the generic approvals service.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**enabled** | **bool** | Indicates if timeout is enabled. | [optional] [default to False]
**days_until_timeout** | **int** | Number of days until the approval request times out. | [optional] 
**timeout_result** | **str** | Result of the approval when it times out. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.approval_status_dto_timeout_config import ApprovalStatusDtoTimeoutConfig

approval_status_dto_timeout_config = ApprovalStatusDtoTimeoutConfig(
enabled=True,
days_until_timeout=2,
timeout_result='EXPIRED'
)

```
[[Back to top]](#) 

