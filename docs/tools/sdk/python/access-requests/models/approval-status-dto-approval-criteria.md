# ApprovalStatusDtoApprovalCriteria

# ApprovalStatusDtoApprovalCriteria

Criteria that decide when the approval step is approved or rejected, when the approval is handled by the generic approvals service.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **str** | Type of the approval criteria. | [optional] 
**approval** | [**ApprovalStatusDtoApprovalCriteriaApproval**](approval-status-dto-approval-criteria-approval) |  | [optional] 
**rejection** | [**ApprovalStatusDtoApprovalCriteriaRejection**](approval-status-dto-approval-criteria-rejection) |  | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.approval_status_dto_approval_criteria import ApprovalStatusDtoApprovalCriteria

approval_status_dto_approval_criteria = ApprovalStatusDtoApprovalCriteria(
type='SERIAL',
approval=sailpoint.access_requests.models.approval_status_dto_approval_criteria_approval.ApprovalStatusDto_approvalCriteria_approval(
                    calculation_type = 'COUNT', 
                    value = 1, ),
rejection=sailpoint.access_requests.models.approval_status_dto_approval_criteria_rejection.ApprovalStatusDto_approvalCriteria_rejection(
                    calculation_type = 'COUNT', 
                    value = 1, )
)

```
[[Back to top]](#) 

