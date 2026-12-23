# CompletedApproval

# CompletedApproval

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | The approval id. | [optional] 
**Name** | **String** | The name of the approval. | [optional] 
**Created** | **System.DateTime** | When the approval was created. | [optional] 
**Modified** | **System.DateTime** | When the approval was modified last time. | [optional] 
**RequestCreated** | **System.DateTime** | When the access-request was created. | [optional] 
**RequestType** | **AccessRequestType** |  | [optional] 
**IdentityType** |  **Enum** [  "HUMAN",    "MACHINE" ] | Type of identity the access was requested for. Requests without a stored identity type are returned as `HUMAN`.  | [optional] 
**Requester** | [**AccessItemRequester**](access-item-requester) |  | [optional] 
**RequestedFor** | [**CompletedApprovalRequestedFor**](completed-approval-requested-for) |  | [optional] 
**ReviewedBy** | [**AccessItemReviewedBy**](access-item-reviewed-by) |  | [optional] 
**Owner** | [**OwnerDto**](owner-dto) |  | [optional] 
**RequestedObject** | [**RequestableObjectReference**](requestable-object-reference) |  | [optional] 
**RequesterComment** | [**CompletedApprovalRequesterComment**](completed-approval-requester-comment) |  | [optional] 
**ReviewerComment** | [**CommentDto**](comment-dto) |  | [optional] 
**PreviousReviewersComments** | [**[]CommentDto**](comment-dto) | The history of the previous reviewers comments. | [optional] 
**ForwardHistory** | [**[]ApprovalForwardHistory**](approval-forward-history) | The history of approval forward action. | [optional] 
**CommentRequiredWhenRejected** | **Boolean** | When true the rejector has to provide comments when rejecting | [optional] [default to $false]
**State** | **CompletedApprovalState** |  | [optional] 
**RemoveDate** | **System.DateTime** | The date the role or access profile or entitlement is no longer assigned to the specified identity. | [optional] 
**RemoveDateUpdateRequested** | **Boolean** | If true, then the request was to change the remove date or sunset date. | [optional] [default to $false]
**CurrentRemoveDate** | **System.DateTime** | The remove date or sunset date that was assigned at the time of the request. | [optional] 
**StartDate** | **System.DateTime** | The date the role or access profile or entitlement is/will assigned to the specified identity. | [optional] 
**StartDateUpdateRequested** | **Boolean** | If true, then the request is to change the start date or sunrise date. | [optional] [default to $false]
**CurrentStartDate** | **System.DateTime** | The start date or sunrise date that was assigned at the time of the request. | [optional] 
**SodViolationContext** | [**SodViolationContextCheckCompleted**](sod-violation-context-check-completed) |  | [optional] 
**PreApprovalTriggerResult** | [**CompletedApprovalPreApprovalTriggerResult**](completed-approval-pre-approval-trigger-result) |  | [optional] 
**ClientMetadata** | **map[string]String** | Arbitrary key-value pairs provided during the request. | [optional] 
**RequestedAccounts** | [**[]RequestedAccountRef**](requested-account-ref) | The accounts selected by the user for the access to be provisioned on, in case they have multiple accounts on one or more sources. | [optional] 
**PrivilegeLevel** | **String** | The privilege level of the requested access item, if applicable. | [optional] 
**MaxPermittedAccessDuration** | [**PendingApprovalMaxPermittedAccessDuration**](pending-approval-max-permitted-access-duration) |  | [optional] 
**JitDetails** | **[]EntitlementStateSnapshotJitDetail** | JIT (Just-In-Time) details for the requested access item, if applicable. | [optional] 
**Form** | [**PendingApprovalForm**](pending-approval-form) |  | [optional] 
**Privileged** | **String** | Indicates whether the requested access item is privileged, if known. | [optional] 
**AssignmentContext** | [**PendingApprovalAssignmentContext**](pending-approval-assignment-context) |  | [optional] 

## Examples

- Prepare the resource
```powershell
$CompletedApproval = Initialize-CompletedApproval  -Id id12345 `
 -Name aName `
 -Created 2017-07-11T18:45:37.098Z `
 -Modified 2018-07-25T20:22:28.104Z `
 -RequestCreated 2017-07-11T18:45:35.098Z `
 -RequestType null `
 -IdentityType HUMAN `
 -Requester null `
 -RequestedFor null `
 -ReviewedBy null `
 -Owner null `
 -RequestedObject null `
 -RequesterComment null `
 -ReviewerComment null `
 -PreviousReviewersComments null `
 -ForwardHistory null `
 -CommentRequiredWhenRejected true `
 -State null `
 -RemoveDate 2020-07-11T00:00Z `
 -RemoveDateUpdateRequested true `
 -CurrentRemoveDate 2020-07-11T00:00Z `
 -StartDate 2020-07-11T00:00Z `
 -StartDateUpdateRequested true `
 -CurrentStartDate 2020-07-11T00:00Z `
 -SodViolationContext null `
 -PreApprovalTriggerResult null `
 -ClientMetadata {"requestedAppName":"test-app","requestedAppId":"2c91808f7892918f0178b78da4a305a1"} `
 -RequestedAccounts null `
 -PrivilegeLevel High `
 -MaxPermittedAccessDuration null `
 -JitDetails null `
 -Form null `
 -Privileged true `
 -AssignmentContext null
```

- Convert the resource to JSON
```powershell
$CompletedApproval | ConvertTo-JSON
```


[[Back to top]](#) 

