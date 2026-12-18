# ApprovalDecisionReference

# ApprovalDecisionReference

An identity or group that reviewed the approval step, with its decision.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **str** | Type of the reviewer. | [optional] 
**id** | **str** | ID of the reviewer. | [optional] 
**name** | **str** | Display name of the reviewer. | [optional] 
**decision** | **ManualWorkItemState** |  | [optional] 
**members** | [**[]ApprovalDecisionReferenceMembersInner**](approval-decision-reference-members-inner) | Members of the reviewer group that took part in the decision. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.approval_decision_reference import ApprovalDecisionReference

approval_decision_reference = ApprovalDecisionReference(
type='IDENTITY',
id='2c3780a46faadee4016fb4e018c20652',
name='Allen Albertson',
decision='PENDING',
members=[
                    sailpoint.access_requests.models.approval_decision_reference_members_inner.ApprovalDecisionReference_members_inner(
                        type = 'IDENTITY', 
                        id = '2c3780a46faadee4016fb4e018c20652', 
                        name = 'Allen Albertson', )
                    ]
)

```
[[Back to top]](#) 

