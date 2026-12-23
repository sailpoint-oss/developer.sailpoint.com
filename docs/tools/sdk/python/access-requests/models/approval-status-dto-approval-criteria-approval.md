# ApprovalStatusDtoApprovalCriteriaApproval

# ApprovalStatusDtoApprovalCriteriaApproval

Criteria for approval.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**calculation_type** | **str** | How the value is calculated. | [optional] 
**value** | **int** | Number or percentage of approvers needed. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.approval_status_dto_approval_criteria_approval import ApprovalStatusDtoApprovalCriteriaApproval

approval_status_dto_approval_criteria_approval = ApprovalStatusDtoApprovalCriteriaApproval(
calculation_type='COUNT',
value=1
)

```
[[Back to top]](#) 

