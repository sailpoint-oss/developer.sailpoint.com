# AccessRequestAdminItemStatus

# AccessRequestAdminItemStatus

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | ID of the access request. This is a new property as of 2025. Older access requests may not have an ID. | [optional] 
**Name** | **String** | Human-readable display name of the item being requested. | [optional] 
**Type** |  **Enum** [  "ACCESS_PROFILE",    "ROLE",    "ENTITLEMENT" ] | Type of requested object. | [optional] 
**CancelledRequestDetails** | [**CancelledRequestDetails**](cancelled-request-details) |  | [optional] 
**ErrorMessages** | **[]ErrorMessageDto[]** | List of localized error messages, if any, encountered during the approval/provisioning process. | [optional] 
**State** | **RequestedItemStatusRequestState** |  | [optional] 
**ApprovalDetails** | [**[]ApprovalStatusDto**](approval-status-dto) | Approval details for each item. | [optional] 
**ApprovalIds** | **[]String** | List of approval IDs associated with the request. | [optional] 
**ManualWorkItemDetails** | [**[]ManualWorkItemDetails**](manual-work-item-details) | Manual work items created for provisioning the item. | [optional] 
**AccountActivityItemId** | **String** | Id of associated account activity item. | [optional] 
**RequestType** | **AccessRequestType** |  | [optional] 
**Modified** | **System.DateTime** | When the request was last modified. | [optional] 
**Created** | **System.DateTime** | When the request was created. | [optional] 
**Requester** | [**AccessItemRequester**](access-item-requester) |  | [optional] 
**RequestedFor** | [**RequestedItemStatusRequestedFor**](requested-item-status-requested-for) |  | [optional] 
**IdentityType** |  **Enum** [  "HUMAN",    "MACHINE" ] | Type of identity the access was requested for. Requests without a stored identity type are returned as `HUMAN`.  | [optional] 
**RequesterComment** | [**CommentDto**](comment-dto) |  | [optional] 
**SodViolationContext** | [**SodViolationContextCheckCompleted**](sod-violation-context-check-completed) |  | [optional] 
**ProvisioningDetails** | [**ProvisioningDetails**](provisioning-details) |  | [optional] 
**PreApprovalTriggerDetails** | [**PreApprovalTriggerDetails**](pre-approval-trigger-details) |  | [optional] 
**AccessRequestPhases** | [**[]AccessRequestPhases**](access-request-phases) | A list of Phases that the Access Request has gone through in order, to help determine the status of the request. | [optional] 
**Description** | **String** | Description associated to the requested object. | [optional] 
**StartDate** | **System.DateTime** | When the role access is scheduled for provisioning. | [optional] 
**RemoveDate** | **System.DateTime** | When the role access is scheduled for removal. | [optional] 
**Cancelable** | **Boolean** | True if the request can be canceled. | [optional] [default to $false]
**ReauthorizationRequired** | **Boolean** | True if re-auth is required. | [optional] [default to $false]
**AccessRequestId** | **String** | This is the account activity id. | [optional] 
**ClientMetadata** | **map[string]String** | Arbitrary key-value pairs, if any were included in the corresponding access request | [optional] 
**Form** | [**RequestedItemStatusForm**](requested-item-status-form) |  | [optional] 
**SodViolationId** | **String** | ID of the separation of duties (SoD) violation record of this request item, if any. | [optional] 
**SodPoliciesViolated** | **[]System.Collections.Hashtable** | Separation of duties (SoD) policies that this request item violates, if any. | [optional] 
**AccessRequestPolicyCheckDetails** | [**RequestedItemStatusAccessRequestPolicyCheckDetails**](requested-item-status-access-request-policy-check-details) |  | [optional] 
**AccessRequestContext** | [**AccessRequestContext**](access-request-context) |  | [optional] 
**Privileged** | **String** | Indicates whether the requested access item is privileged, if known. | [optional] 
**RequestedAccounts** | [**[]RequestedAccountRef**](requested-account-ref) | The accounts selected for the access to be provisioned on, in case the requested-for identity has multiple accounts on one or more sources. | [optional] 
**PrivilegeLevel** | **String** | The privilege level of the requested access item, if applicable. | [optional] 
**JitDetails** | **[]EntitlementStateSnapshotJitDetail** | JIT (Just-In-Time) details for the requested access item, if applicable. | [optional] 

## Examples

- Prepare the resource
```powershell
$AccessRequestAdminItemStatus = Initialize-AccessRequestAdminItemStatus  -Id 2c9180926cbfbddd016cbfc7c3b10010 `
 -Name AccessProfile1 `
 -Type ACCESS_PROFILE `
 -CancelledRequestDetails null `
 -ErrorMessages null `
 -State null `
 -ApprovalDetails null `
 -ApprovalIds ["85f0cf482dd44327b593624c07906c21","fa57e1bfa36f41ee85e33ee59fcbeac5"] `
 -ManualWorkItemDetails null `
 -AccountActivityItemId 2c9180926cbfbddd016cbfc7c3b10010 `
 -RequestType null `
 -Modified 2019-08-23T18:52:59.162Z `
 -Created 2019-08-23T18:40:35.772Z `
 -Requester null `
 -RequestedFor null `
 -IdentityType HUMAN `
 -RequesterComment null `
 -SodViolationContext null `
 -ProvisioningDetails null `
 -PreApprovalTriggerDetails null `
 -AccessRequestPhases null `
 -Description This is the Engineering role that engineers are granted. `
 -StartDate 2019-10-21T00:00Z `
 -RemoveDate 2019-10-23T00:00Z `
 -Cancelable true `
 -ReauthorizationRequired true `
 -AccessRequestId 2b838de9-db9b-abcf-e646-d4f274ad4238 `
 -ClientMetadata {"key1":"value1","key2":"value2"} `
 -Form null `
 -SodViolationId 2c9180835d2e5168015d32f890ca1581 `
 -SodPoliciesViolated null `
 -AccessRequestPolicyCheckDetails null `
 -AccessRequestContext null `
 -Privileged true `
 -RequestedAccounts null `
 -PrivilegeLevel High `
 -JitDetails null
```

- Convert the resource to JSON
```powershell
$AccessRequestAdminItemStatus | ConvertTo-JSON
```


[[Back to top]](#) 

