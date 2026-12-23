# ApprovalStatusDtoApproverCommentsInner

# ApprovalStatusDtoApproverCommentsInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**comment** | **str** | The comment text. | [optional] 
**author** | [**ApprovalStatusDtoApproverCommentsInnerAuthor**](approval-status-dto-approver-comments-inner-author) |  | [optional] 
**created_date** | **datetime** | When the comment was added. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.approval_status_dto_approver_comments_inner import ApprovalStatusDtoApproverCommentsInner

approval_status_dto_approver_comments_inner = ApprovalStatusDtoApproverCommentsInner(
comment='Approved for the Q3 project.',
author=sailpoint.access_requests.models.approval_status_dto_approver_comments_inner_author.ApprovalStatusDto_approverComments_inner_author(
                    identity_id = '2c3780a46faadee4016fb4e018c20652', 
                    name = 'Allen Albertson', ),
created_date='2024-03-07T05:00Z'
)

```
[[Back to top]](#) 

