# ApprovalStatusDtoApprovalCriteriaRejection

# ApprovalStatusDtoApprovalCriteriaRejection

Criteria for rejection.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**calculation_type** | **str** | How the value is calculated. | [optional] 
**value** | **int** | Number or percentage of rejecters needed. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.approval_status_dto_approval_criteria_rejection import ApprovalStatusDtoApprovalCriteriaRejection

approval_status_dto_approval_criteria_rejection = ApprovalStatusDtoApprovalCriteriaRejection(
calculation_type='COUNT',
value=1
)

```
[[Back to top]](#) 

