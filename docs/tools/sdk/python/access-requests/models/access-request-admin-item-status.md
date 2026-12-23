# AccessRequestAdminItemStatus

# AccessRequestAdminItemStatus


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | ID of the access request. This is a new property as of 2025. Older access requests may not have an ID. | [optional] 
**name** | **str** | Human-readable display name of the item being requested. | [optional] 
**type** |  **Enum** [  'ACCESS_PROFILE',    'ROLE',    'ENTITLEMENT' ] | Type of requested object. | [optional] 
**cancelled_request_details** | [**CancelledRequestDetails**](cancelled-request-details) |  | [optional] 
**error_messages** | **[]List[ErrorMessageDto]** | List of localized error messages, if any, encountered during the approval/provisioning process. | [optional] 
**state** | **RequestedItemStatusRequestState** |  | [optional] 
**approval_details** | [**[]ApprovalStatusDto**](approval-status-dto) | Approval details for each item. | [optional] 
**approval_ids** | **[]str** | List of approval IDs associated with the request. | [optional] 
**manual_work_item_details** | [**[]ManualWorkItemDetails**](manual-work-item-details) | Manual work items created for provisioning the item. | [optional] 
**account_activity_item_id** | **str** | Id of associated account activity item. | [optional] 
**request_type** | **AccessRequestType** |  | [optional] 
**modified** | **datetime** | When the request was last modified. | [optional] 
**created** | **datetime** | When the request was created. | [optional] 
**requester** | [**AccessItemRequester**](access-item-requester) |  | [optional] 
**requested_for** | [**RequestedItemStatusRequestedFor**](requested-item-status-requested-for) |  | [optional] 
**identity_type** |  **Enum** [  'HUMAN',    'MACHINE' ] | Type of identity the access was requested for. Requests without a stored identity type are returned as `HUMAN`.  | [optional] 
**requester_comment** | [**CommentDto**](comment-dto) |  | [optional] 
**sod_violation_context** | [**SodViolationContextCheckCompleted**](sod-violation-context-check-completed) |  | [optional] 
**provisioning_details** | [**ProvisioningDetails**](provisioning-details) |  | [optional] 
**pre_approval_trigger_details** | [**PreApprovalTriggerDetails**](pre-approval-trigger-details) |  | [optional] 
**access_request_phases** | [**[]AccessRequestPhases**](access-request-phases) | A list of Phases that the Access Request has gone through in order, to help determine the status of the request. | [optional] 
**description** | **str** | Description associated to the requested object. | [optional] 
**start_date** | **datetime** | When the role access is scheduled for provisioning. | [optional] 
**remove_date** | **datetime** | When the role access is scheduled for removal. | [optional] 
**cancelable** | **bool** | True if the request can be canceled. | [optional] [default to False]
**reauthorization_required** | **bool** | True if re-auth is required. | [optional] [default to False]
**access_request_id** | **str** | This is the account activity id. | [optional] 
**client_metadata** | **map[string]str** | Arbitrary key-value pairs, if any were included in the corresponding access request | [optional] 
**form** | [**RequestedItemStatusForm**](requested-item-status-form) |  | [optional] 
**sod_violation_id** | **str** | ID of the separation of duties (SoD) violation record of this request item, if any. | [optional] 
**sod_policies_violated** | **[]Dict[str, object]** | Separation of duties (SoD) policies that this request item violates, if any. | [optional] 
**access_request_policy_check_details** | [**RequestedItemStatusAccessRequestPolicyCheckDetails**](requested-item-status-access-request-policy-check-details) |  | [optional] 
**access_request_context** | [**AccessRequestContext**](access-request-context) |  | [optional] 
**privileged** | **str** | Indicates whether the requested access item is privileged, if known. | [optional] 
**requested_accounts** | [**[]RequestedAccountRef**](requested-account-ref) | The accounts selected for the access to be provisioned on, in case the requested-for identity has multiple accounts on one or more sources. | [optional] 
**privilege_level** | **str** | The privilege level of the requested access item, if applicable. | [optional] 
**jit_details** | **[]EntitlementStateSnapshotJitDetail** | JIT (Just-In-Time) details for the requested access item, if applicable. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.access_request_admin_item_status import AccessRequestAdminItemStatus

access_request_admin_item_status = AccessRequestAdminItemStatus(
id='2c9180926cbfbddd016cbfc7c3b10010',
name='AccessProfile1',
type='ACCESS_PROFILE',
cancelled_request_details=sailpoint.access_requests.models.cancelled_request_details.Cancelled Request Details(
                    comment = 'This request must be cancelled.', 
                    owner = sailpoint.access_requests.models.identity_reference_with_email.Identity Reference With Email(
                        type = 'IDENTITY', 
                        id = '2c3780a46faadee4016fb4e018c20652', 
                        name = 'Allen Albertson', 
                        email = 'allen.albertson@example.com', ), 
                    modified = '2019-12-20T09:17:12.192Z', ),
error_messages=[
                    {"locale":"en-US","localeOrigin":"DEFAULT","text":"Error Message"}
                    ],
state='EXECUTING',
approval_details=[
                    sailpoint.access_requests.models.approval_status_dto.Approval Status Dto(
                        approval_id = '2c9180877b2b6ea4017b2c545f971429', 
                        forwarded = False, 
                        forward_history = [
                            sailpoint.access_requests.models.approval_forward_history.Approval Forward History(
                                old_approver_name = 'Frank Mir', 
                                new_approver_name = 'Al Volta', 
                                comment = 'Forwarding from Frank to Al', 
                                modified = '2019-08-23T18:52:57.398Z', 
                                forwarder_name = 'William Wilson', 
                                reassignment_type = 'AUTOMATIC_REASSIGNMENT', )
                            ], 
                        original_owner = sailpoint.access_requests.models.identity_reference_with_email.Identity Reference With Email(
                            type = 'IDENTITY', 
                            id = '2c3780a46faadee4016fb4e018c20652', 
                            name = 'Allen Albertson', 
                            email = 'allen.albertson@example.com', ), 
                        current_owner = sailpoint.access_requests.models.identity_reference_with_email.Identity Reference With Email(
                            type = 'IDENTITY', 
                            id = '2c3780a46faadee4016fb4e018c20652', 
                            name = 'Allen Albertson', 
                            email = 'allen.albertson@example.com', ), 
                        current_owners = [
                            sailpoint.access_requests.models.approval_owner_group_reference.Approval Owner Group Reference(
                                type = 'GOVERNANCE_GROUP', 
                                id = '2c9180835d2e5168015d32f890ca1581', 
                                name = 'Finance Approvers', 
                                serial_order = 0, 
                                members = [
                                    
                                    ], )
                            ], 
                        reviewed_by = , 
                        reviewed_by_identities = [
                            sailpoint.access_requests.models.approval_decision_reference.Approval Decision Reference(
                                type = 'IDENTITY', 
                                id = '2c3780a46faadee4016fb4e018c20652', 
                                name = 'Allen Albertson', 
                                decision = 'PENDING', )
                            ], 
                        modified = '2019-08-23T18:52:57.398Z', 
                        status = 'PENDING', 
                        scheme = 'MANAGER', 
                        error_messages = [
                            sailpoint.access_requests.models.error_message_dto.Error Message Dto(
                                locale = 'en-US', 
                                locale_origin = 'DEFAULT', 
                                text = 'The request was syntactically correct but its content is semantically invalid.', )
                            ], 
                        comment = 'I approve this request', 
                        approver_comments = [
                            sailpoint.access_requests.models.approval_status_dto_approver_comments_inner.ApprovalStatusDto_approverComments_inner(
                                comment = 'Approved for the Q3 project.', 
                                author = sailpoint.access_requests.models.approval_status_dto_approver_comments_inner_author.ApprovalStatusDto_approverComments_inner_author(
                                    identity_id = '2c3780a46faadee4016fb4e018c20652', 
                                    name = 'Allen Albertson', ), 
                                created_date = '2024-03-07T05:00Z', )
                            ], 
                        start_date = '2020-07-01T00:00Z', 
                        remove_date = '2020-07-11T00:00Z', 
                        timeout_config = sailpoint.access_requests.models.approval_status_dto_timeout_config.ApprovalStatusDto_timeoutConfig(
                            enabled = True, 
                            days_until_timeout = 2, 
                            timeout_result = 'EXPIRED', ), 
                        approval_criteria = sailpoint.access_requests.models.approval_status_dto_approval_criteria.ApprovalStatusDto_approvalCriteria(
                            type = 'SERIAL', 
                            approval = sailpoint.access_requests.models.approval_status_dto_approval_criteria_approval.ApprovalStatusDto_approvalCriteria_approval(
                                calculation_type = 'COUNT', 
                                value = 1, ), 
                            rejection = sailpoint.access_requests.models.approval_status_dto_approval_criteria_rejection.ApprovalStatusDto_approvalCriteria_rejection(
                                calculation_type = 'COUNT', 
                                value = 1, ), ), )
                    ],
approval_ids=["85f0cf482dd44327b593624c07906c21","fa57e1bfa36f41ee85e33ee59fcbeac5"],
manual_work_item_details=[
                    sailpoint.access_requests.models.manual_work_item_details.Manual Work Item Details(
                        forwarded = True, 
                        original_owner = sailpoint.access_requests.models.identity_reference_with_email.Identity Reference With Email(
                            type = 'IDENTITY', 
                            id = '2c3780a46faadee4016fb4e018c20652', 
                            name = 'Allen Albertson', 
                            email = 'allen.albertson@example.com', ), 
                        current_owner = sailpoint.access_requests.models.identity_reference_with_email.Identity Reference With Email(
                            type = 'IDENTITY', 
                            id = '2c3780a46faadee4016fb4e018c20652', 
                            name = 'Allen Albertson', 
                            email = 'allen.albertson@example.com', ), 
                        modified = '2019-08-23T18:52:57.398Z', 
                        status = 'PENDING', 
                        forward_history = [
                            sailpoint.access_requests.models.approval_forward_history.Approval Forward History(
                                old_approver_name = 'Frank Mir', 
                                new_approver_name = 'Al Volta', 
                                comment = 'Forwarding from Frank to Al', 
                                modified = '2019-08-23T18:52:57.398Z', 
                                forwarder_name = 'William Wilson', 
                                reassignment_type = 'AUTOMATIC_REASSIGNMENT', )
                            ], 
                        current_owners = [
                            sailpoint.access_requests.models.approval_owner_group_reference.Approval Owner Group Reference(
                                type = 'GOVERNANCE_GROUP', 
                                id = '2c9180835d2e5168015d32f890ca1581', 
                                name = 'Finance Approvers', 
                                serial_order = 0, 
                                members = [
                                    
                                    ], )
                            ], 
                        reviewed_by = , 
                        reviewed_by_identities = [
                            sailpoint.access_requests.models.approval_decision_reference.Approval Decision Reference(
                                type = 'IDENTITY', 
                                id = '2c3780a46faadee4016fb4e018c20652', 
                                name = 'Allen Albertson', 
                                decision = 'PENDING', )
                            ], )
                    ],
account_activity_item_id='2c9180926cbfbddd016cbfc7c3b10010',
request_type='GRANT_ACCESS',
modified='2019-08-23T18:52:59.162Z',
created='2019-08-23T18:40:35.772Z',
requester=sailpoint.access_requests.models.access_item_requester.Access Item Requester(
                    type = 'IDENTITY', 
                    id = '2c7180a46faadee4016fb4e018c20648', 
                    name = 'William Wilson', ),
requested_for=sailpoint.access_requests.models.requested_item_status_requested_for.RequestedItemStatus_requestedFor(
                    type = 'IDENTITY', 
                    id = '2c9180835d191a86015d28455b4b232a', 
                    name = 'William Wilson', ),
identity_type='HUMAN',
requester_comment=sailpoint.access_requests.models.comment_dto.Comment Dto(
                    comment = 'This is a comment.', 
                    created = '2017-07-11T18:45:37.098Z', 
                    author = sailpoint.access_requests.models.comment_dto_author.CommentDto_author(
                        type = 'IDENTITY', 
                        id = '2c9180847e25f377017e2ae8cae4650b', 
                        name = 'john.doe', ), ),
sod_violation_context=sailpoint.access_requests.models.sod_violation_context_check_completed.Sod Violation Context Check Completed(
                    state = 'SUCCESS', 
                    uuid = 'f73d16e9-a038-46c5-b217-1246e15fdbdd', 
                    violation_check_result = sailpoint.access_requests.models.sod_violation_check_result.Sod Violation Check Result(
                        message = sailpoint.access_requests.models.error_message_dto.Error Message Dto(
                            locale = 'en-US', 
                            locale_origin = 'DEFAULT', 
                            text = 'The request was syntactically correct but its content is semantically invalid.', ), 
                        client_metadata = {"requestedAppName":"test-app","requestedAppId":"2c91808f7892918f0178b78da4a305a1"}, 
                        violation_contexts = [
                            sailpoint.access_requests.models.sod_violation_context.Sod Violation Context(
                                policy = sailpoint.access_requests.models.sod_policy_dto.Sod Policy Dto(
                                    type = 'SOD_POLICY', 
                                    id = '0f11f2a4-7c94-4bf3-a2bd-742580fe3bde', 
                                    name = 'Business SOD Policy', ), 
                                conflicting_access_criteria = sailpoint.access_requests.models.sod_violation_context_conflicting_access_criteria.SodViolationContext_conflictingAccessCriteria(
                                    left_criteria = sailpoint.access_requests.models.sod_violation_context_conflicting_access_criteria_left_criteria.SodViolationContext_conflictingAccessCriteria_leftCriteria(
                                        criteria_list = [
                                            sailpoint.access_requests.models.sod_exempt_criteria.Sod Exempt Criteria(
                                                existing = True, 
                                                type = 'IDENTITY', 
                                                id = '2c918085771e9d3301773b3cb66f6398', 
                                                name = 'My HR Entitlement', )
                                            ], ), 
                                    right_criteria = sailpoint.access_requests.models.sod_violation_context_conflicting_access_criteria_left_criteria.SodViolationContext_conflictingAccessCriteria_leftCriteria(), ), )
                            ], 
                        violated_policies = [
                            sailpoint.access_requests.models.sod_policy_dto.Sod Policy Dto(
                                id = '0f11f2a4-7c94-4bf3-a2bd-742580fe3bde', 
                                name = 'Business SOD Policy', )
                            ], ), ),
provisioning_details=sailpoint.access_requests.models.provisioning_details.Provisioning Details(
                    ordered_sub_phase_references = 'manualWorkItemDetails', ),
pre_approval_trigger_details=sailpoint.access_requests.models.pre_approval_trigger_details.Pre Approval Trigger Details(
                    comment = 'Access is Approved', 
                    reviewer = 'John Doe', 
                    decision = 'APPROVED', 
                    date = '2023-04-11T17:42:25.613Z', ),
access_request_phases=[
                    sailpoint.access_requests.models.access_request_phases.Access Request Phases(
                        started = '2020-07-11T00:00Z', 
                        finished = '2020-07-12T00:00Z', 
                        name = 'APPROVAL_PHASE', 
                        state = 'COMPLETED', 
                        result = 'SUCCESSFUL', 
                        phase_reference = 'approvalDetails', )
                    ],
description='This is the Engineering role that engineers are granted.',
start_date='2019-10-21T00:00Z',
remove_date='2019-10-23T00:00Z',
cancelable=True,
reauthorization_required=True,
access_request_id='2b838de9-db9b-abcf-e646-d4f274ad4238',
client_metadata={"key1":"value1","key2":"value2"},
form=,
sod_violation_id='2c9180835d2e5168015d32f890ca1581',
sod_policies_violated=[
                    { }
                    ],
access_request_policy_check_details=sailpoint.access_requests.models.requested_item_status_access_request_policy_check_details.RequestedItemStatus_accessRequestPolicyCheckDetails(
                    outcome = 'PASSED', ),
access_request_context=sailpoint.access_requests.models.access_request_context.Access Request Context(
                    context_attributes = [
                        sailpoint.access_requests.models.context_attribute_dto.Context Attribute Dto(
                            attribute = 'location', 
                            value = Austin, 
                            derived = False, )
                        ], ),
privileged='true',
requested_accounts=[
                    sailpoint.access_requests.models.requested_account_ref.Requested Account Ref(
                        name = 'Glen.067da3248e914', 
                        type = 'IDENTITY', 
                        account_uuid = '{fab7119e-004f-4822-9c33-b8d570d6c6a6}', 
                        account_id = 'CN=Glen 067da3248e914,OU=YOUROU,OU=org-data-service,DC=YOURDC,DC=local', 
                        source_name = 'Multi Account AD source name', )
                    ],
privilege_level='High',
jit_details=[
                    { }
                    ]
)

```
[[Back to top]](#) 

