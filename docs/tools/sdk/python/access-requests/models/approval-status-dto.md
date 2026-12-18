# ApprovalStatusDto

# ApprovalStatusDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**approval_id** | **str** | Unique identifier for the approval. May be null; use the `approvalIds` list on the item status to get the populated approval IDs. | [optional] 
**forwarded** | **bool** | True if the request for this item was forwarded from one owner to another. | [optional] [default to False]
**forward_history** | [**[]ApprovalForwardHistory**](approval-forward-history) | The history of approval forward action. | [optional] 
**original_owner** | [**IdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**current_owner** | [**IdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**current_owners** | [**[]ApprovalOwnerGroupReference**](approval-owner-group-reference) | Current owners of the work item, when it is assigned to several owners or owner groups. | [optional] 
**reviewed_by** | [**IdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**reviewed_by_identities** | [**[]ApprovalDecisionReference**](approval-decision-reference) | Identities or groups that reviewed the item, with their decisions. | [optional] 
**modified** | **datetime** | Time at which item was modified. | [optional] 
**status** | **ManualWorkItemState** |  | [optional] 
**scheme** | **ApprovalScheme** |  | [optional] 
**error_messages** | [**[]ErrorMessageDto**](error-message-dto) | If the request failed, includes any error messages that were generated. | [optional] 
**comment** | **str** | Comment, if any, provided by the approver. | [optional] 
**approver_comments** | [**[]ApprovalStatusDtoApproverCommentsInner**](approval-status-dto-approver-comments-inner) | Comments added by approvers on this approval step. | [optional] 
**start_date** | **datetime** | The date the access is scheduled to be provisioned (sunrise date), if one was requested. | [optional] 
**remove_date** | **datetime** | The date the role or access profile or entitlement is no longer assigned to the specified identity. | [optional] 
**timeout_config** | [**ApprovalStatusDtoTimeoutConfig**](approval-status-dto-timeout-config) |  | [optional] 
**approval_criteria** | [**ApprovalStatusDtoApprovalCriteria**](approval-status-dto-approval-criteria) |  | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.approval_status_dto import ApprovalStatusDto

approval_status_dto = ApprovalStatusDto(
approval_id='2c9180877b2b6ea4017b2c545f971429',
forwarded=False,
forward_history=[
                    sailpoint.access_requests.models.approval_forward_history.Approval Forward History(
                        old_approver_name = 'Frank Mir', 
                        new_approver_name = 'Al Volta', 
                        comment = 'Forwarding from Frank to Al', 
                        modified = '2019-08-23T18:52:57.398Z', 
                        forwarder_name = 'William Wilson', 
                        reassignment_type = 'AUTOMATIC_REASSIGNMENT', )
                    ],
original_owner=sailpoint.access_requests.models.identity_reference_with_email.Identity Reference With Email(
                    type = 'IDENTITY', 
                    id = '2c3780a46faadee4016fb4e018c20652', 
                    name = 'Allen Albertson', 
                    email = 'allen.albertson@example.com', ),
current_owner=sailpoint.access_requests.models.identity_reference_with_email.Identity Reference With Email(
                    type = 'IDENTITY', 
                    id = '2c3780a46faadee4016fb4e018c20652', 
                    name = 'Allen Albertson', 
                    email = 'allen.albertson@example.com', ),
current_owners=[
                    sailpoint.access_requests.models.approval_owner_group_reference.Approval Owner Group Reference(
                        type = 'GOVERNANCE_GROUP', 
                        id = '2c9180835d2e5168015d32f890ca1581', 
                        name = 'Finance Approvers', 
                        serial_order = 0, 
                        members = [
                            sailpoint.access_requests.models.identity_reference_with_email.Identity Reference With Email(
                                type = 'IDENTITY', 
                                id = '2c3780a46faadee4016fb4e018c20652', 
                                name = 'Allen Albertson', 
                                email = 'allen.albertson@example.com', )
                            ], )
                    ],
reviewed_by=sailpoint.access_requests.models.identity_reference_with_email.Identity Reference With Email(
                    type = 'IDENTITY', 
                    id = '2c3780a46faadee4016fb4e018c20652', 
                    name = 'Allen Albertson', 
                    email = 'allen.albertson@example.com', ),
reviewed_by_identities=[
                    sailpoint.access_requests.models.approval_decision_reference.Approval Decision Reference(
                        type = 'IDENTITY', 
                        id = '2c3780a46faadee4016fb4e018c20652', 
                        name = 'Allen Albertson', 
                        decision = 'PENDING', 
                        members = [
                            sailpoint.access_requests.models.approval_decision_reference_members_inner.ApprovalDecisionReference_members_inner(
                                type = 'IDENTITY', 
                                id = '2c3780a46faadee4016fb4e018c20652', 
                                name = 'Allen Albertson', )
                            ], )
                    ],
modified='2019-08-23T18:52:57.398Z',
status='PENDING',
scheme='MANAGER',
error_messages=[
                    sailpoint.access_requests.models.error_message_dto.Error Message Dto(
                        locale = 'en-US', 
                        locale_origin = 'DEFAULT', 
                        text = 'The request was syntactically correct but its content is semantically invalid.', )
                    ],
comment='I approve this request',
approver_comments=[
                    sailpoint.access_requests.models.approval_status_dto_approver_comments_inner.ApprovalStatusDto_approverComments_inner(
                        comment = 'Approved for the Q3 project.', 
                        author = sailpoint.access_requests.models.approval_status_dto_approver_comments_inner_author.ApprovalStatusDto_approverComments_inner_author(
                            identity_id = '2c3780a46faadee4016fb4e018c20652', 
                            name = 'Allen Albertson', ), 
                        created_date = '2024-03-07T05:00Z', )
                    ],
start_date='2020-07-01T00:00Z',
remove_date='2020-07-11T00:00Z',
timeout_config=sailpoint.access_requests.models.approval_status_dto_timeout_config.ApprovalStatusDto_timeoutConfig(
                    enabled = True, 
                    days_until_timeout = 2, 
                    timeout_result = 'EXPIRED', ),
approval_criteria=sailpoint.access_requests.models.approval_status_dto_approval_criteria.ApprovalStatusDto_approvalCriteria(
                    type = 'SERIAL', 
                    approval = sailpoint.access_requests.models.approval_status_dto_approval_criteria_approval.ApprovalStatusDto_approvalCriteria_approval(
                        calculation_type = 'COUNT', 
                        value = 1, ), 
                    rejection = sailpoint.access_requests.models.approval_status_dto_approval_criteria_rejection.ApprovalStatusDto_approvalCriteria_rejection(
                        calculation_type = 'COUNT', 
                        value = 1, ), )
)

```
[[Back to top]](#) 

