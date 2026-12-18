# ManualWorkItemDetails

# ManualWorkItemDetails


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**forwarded** | **bool** | True if the request for this item was forwarded from one owner to another. | [optional] [default to False]
**original_owner** | [**IdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**current_owner** | [**IdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**modified** | **datetime** | Time at which item was modified. | [optional] 
**status** | **ManualWorkItemState** |  | [optional] 
**forward_history** | [**[]ApprovalForwardHistory**](approval-forward-history) | The history of approval forward action. | [optional] 
**current_owners** | [**[]ApprovalOwnerGroupReference**](approval-owner-group-reference) | Current owners of the work item, when it is assigned to several owners or owner groups. | [optional] 
**reviewed_by** | [**IdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**reviewed_by_identities** | [**[]ApprovalDecisionReference**](approval-decision-reference) | Identities or groups that reviewed the item, with their decisions. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.manual_work_item_details import ManualWorkItemDetails

manual_work_item_details = ManualWorkItemDetails(
forwarded=True,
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
modified='2019-08-23T18:52:57.398Z',
status='PENDING',
forward_history=[
                    sailpoint.access_requests.models.approval_forward_history.Approval Forward History(
                        old_approver_name = 'Frank Mir', 
                        new_approver_name = 'Al Volta', 
                        comment = 'Forwarding from Frank to Al', 
                        modified = '2019-08-23T18:52:57.398Z', 
                        forwarder_name = 'William Wilson', 
                        reassignment_type = 'AUTOMATIC_REASSIGNMENT', )
                    ],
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
                    ]
)

```
[[Back to top]](#) 

