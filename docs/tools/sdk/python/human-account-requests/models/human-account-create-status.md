# HumanAccountCreateStatus

# HumanAccountCreateStatus

Status of a human account create request, read from its tracking task.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**account_request_id** | **str** | Id of the human account create request. | [optional] 
**request_type** | **str** | Kind of account request. Human account creation is CREATE_HUMAN_ACCOUNT. | [optional] 
**created_at** | **datetime** | Date and time the request was created. | [optional] [readonly] 
**completed_at** | **datetime** | Date and time the request completed. Null while the request is still in progress. | [optional] [readonly] 
**overall_status** |  **Enum** [  'PENDING',    'SUCCESS',    'WARNING',    'ERROR',    'TERMINATED',    'TEMPERROR' ] | Overall status of the request. PENDING while provisioning has not finished. Otherwise the tracking task completion status: SUCCESS, WARNING, ERROR, TERMINATED, or TEMPERROR. | [optional] 
**requester** | [**HumanAccountCreateStatusRequester**](human-account-create-status-requester) |  | [optional] 
**approval_request_id** | **str** | Id of the approval request. Null when the request has no approval. | [optional] 
**account_request_phases** | [**[]HumanAccountRequestPhase**](human-account-request-phase) | Approval and provisioning phases of the request, in that order. | [optional] 
**error_details** | **str** | Error recorded on the request. Null when the request has no error. | [optional] 
\}

## Example

```python
from sailpoint.human_account_requests.models.human_account_create_status import HumanAccountCreateStatus

human_account_create_status = HumanAccountCreateStatus(
account_request_id='2d81808474683da6017468693c260196',
request_type='CREATE_HUMAN_ACCOUNT',
created_at='2026-11-01T10:15:30Z',
completed_at='2026-11-01T11:05:01Z',
overall_status='SUCCESS',
requester=,
approval_request_id='90a7b947-578b-4285-98dc-5d5d01c7b736',
account_request_phases=[{"name":"APPROVAL_PHASE","state":"APPROVED","started":"2026-11-01T10:16:00Z","finished":"2026-11-01T11:00:00Z"},{"name":"PROVISIONING_PHASE","state":"PASSED","started":"2026-11-01T11:01:00Z","finished":"2026-11-01T11:05:00Z"}],
error_details='Provisioning failed for source 6d0458373bec4b4b80460992b76016da'
)

```
[[Back to top]](#) 

