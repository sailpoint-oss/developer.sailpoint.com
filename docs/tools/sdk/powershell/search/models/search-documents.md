# SearchDocuments

# SearchDocuments

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Description** | **String** | Access item's description. | [optional] 
**Created** | **System.DateTime** | ISO-8601 date-time referring to the time when the event occurred. | [optional] 
**Modified** | **System.DateTime** | ISO-8601 date-time referring to the time when the object was last modified. | [optional] 
**Synced** | **String** | ISO-8601 date-time referring to the date-time when object was queued to be synced into search database for use in the search API. This date-time changes anytime there is an update to the object, which triggers a synchronization event being sent to the search database. There may be some delay between the `synced` time and the time when the updated data is actually available in the search API. | [optional] 
**Enabled** | **Boolean** | Indicates whether the access item is currently enabled. | [optional] [default to $false]
**Requestable** | **Boolean** | Indicates whether the access item can be requested. | [optional] [default to $true]
**RequestCommentsRequired** | **Boolean** | Indicates whether comments are required for requests to access the item. | [optional] [default to $false]
**Owner** | [**WorkflowSummaryDocumentOwner**](workflow-summary-document-owner) |  | [optional] 
**Id** | **String** | ID of the workflow summary. The ID is the workflow execution ID, followed by a hyphen and the event ID. | [required]
**Name** | **String** | Name of the role. | [required]
**AccessModelMetadata** | [**[]Accessmodelmetadataitem**](accessmodelmetadataitem) | Access model metadata values assigned to the object. | [optional] 
**GlobalSegment** | **Boolean** | Indicates whether the object is visible to all identities, regardless of segments. | [optional] [default to $false]
**Owners** | [**[]OwnerReference**](owner-reference) | Owners of the object. | [optional] 
**AdditionalOwners** | [**[]OwnerReference**](owner-reference) | Additional owners of the access profile. | [optional] 
**AccessRequestConfig** | [**AccessRequestConfig**](access-request-config) |  | [optional] 
**Source** | [**IdentityDocumentAllOfSource**](identity-document-all-of-source) |  | [optional] 
**Entitlements** | [**[]RoleDocumentAllOfEntitlements**](role-document-all-of-entitlements) | Entitlements included with the role. | [optional] 
**EntitlementCount** | **Int32** | Number of entitlements included with the role. | [optional] 
**Segments** | [**[]BaseSegment**](base-segment) | Segments with the role. | [optional] 
**SegmentCount** | **Int32** | Number of segments with the role. | [optional] 
**Tags** | **[]String** | Tags that have been applied to the object. | [optional] 
**Apps** | [**[]App**](app) | List of applications the identity has access to. | [optional] 
**Pod** | **String** |  | [optional] 
**Org** | **String** |  | [optional] 
**Type** | **DocumentType** |  | [optional] 
**Type** | **String** | Type of the execution history event. Examples include `WorkflowExecutionStarted`, `WorkflowExecutionCompleted`, `WorkflowExecutionFailed`, `ActivityTaskScheduled`, `ActivityTaskCompleted`, and `ActivityTaskFailed`. | [optional] 
**Index** | **String** | Internal metadata field. This field is for SailPoint internal use only and is subject to change without notice. Do not rely on it in your integrations. | [optional] 
**Action** | **String** | Name of the event as it's displayed in audit reports. | [optional] 
**Stage** | **String** | Activity's current stage. | [optional] 
**Status** | **String** | Status of the workflow execution at the time of the event. Possible values include `Completed`, `Failed`, `Canceled`, `Running`, and `Queued`. | [optional] 
**Requester** | [**ActivityIdentity**](activity-identity) |  | [optional] 
**Recipient** | [**ActivityIdentity**](activity-identity) |  | [optional] 
**TrackingNumber** | **String** | ID of the group of events. | [optional] 
**Errors** | **[]String** | Errors provided by the source while completing account actions. | [optional] 
**Warnings** | **[]String** | Warnings provided by the source while completing account actions. | [optional] 
**Approvals** | [**[]Approval**](approval) | Approvals performed on an item during activity. | [optional] 
**OriginalRequests** | [**[]OriginalRequest**](original-request) | Original actions that triggered all individual source actions related to the account action. | [optional] 
**ExpansionItems** | [**[]ExpansionItem**](expansion-item) | Controls that translated the attribute requests into actual provisioning actions on the source. | [optional] 
**AccountRequests** | [**[]AccountRequest**](account-request) | Account data for each individual source action triggered by the original requests. | [optional] 
**RequestType** | **String** | Type of the request that started the account activity. | [optional] 
**External** | **Int64** | Internal metadata field. This field is for SailPoint internal use only and is subject to change without notice. Do not rely on it in your integrations. | [optional] 
**Sources** | **String** | Sources involved in the account activity. | [optional] 
**DisplayName** | **String** | Identity's display name. | [optional] 
**PrivilegeLevel** | [**Privilegelevel**](privilegelevel) |  | [optional] 
**Inheritance** | [**EntitlementDocumentAllOfInheritance**](entitlement-document-all-of-inheritance) |  | [optional] 
**Jit** | **Boolean** | Indicates whether the entitlement is granted just in time (JIT). | [optional] [default to $false]
**PermissionsTruncated** | **Boolean** | Indicates whether the `permissions` list was truncated because it is too large. | [optional] [default to $false]
**CloudGoverned** | **Boolean** | Indicates whether the entitlement is cloud governed. | [optional] [default to $false]
**Privileged** | **Boolean** | Indicates whether the entitlement is privileged. | [optional] [default to $false]
**Attribute** | **String** | Attribute information for the entitlement. | [optional] 
**Value** | **String** | Value of the entitlement. | [optional] 
**SourceSchemaObjectType** | **String** | Source schema object type of the entitlement. | [optional] 
**Schema** | **String** | Schema type of the entitlement. | [optional] 
**Hash** | **String** | Read-only calculated hash value of an entitlement. | [optional] 
**Attributes** | **map[string]AnyType** | Attributes of the event. The available attributes depend on the event type. For example, an `ActivityTaskCompleted` event can include `task`, `stepName`, `displayName`, `technicalName`, and `result`. Values that are not strings or integers are serialized as JSON strings. | [optional] 
**TruncatedAttributes** | **[]String** | Truncated attributes of the entitlement. | [optional] 
**ContainsDataAccess** | **Boolean** | Indicates whether the entitlement contains data access. | [optional] [default to $false]
**ManuallyUpdatedFields** | [**EntitlementDocumentAllOfManuallyUpdatedFields**](entitlement-document-all-of-manually-updated-fields) |  | [optional] 
**Permissions** | [**[]EntitlementDocumentAllOfPermissions**](entitlement-document-all-of-permissions) |  | [optional] 
**Actor** | [**EventDocumentActor**](event-document-actor) |  | [optional] 
**Target** | [**EventDocumentTarget**](event-document-target) |  | [optional] 
**Stack** | **String** | The event's stack. | [optional] 
**IpAddress** | **String** | Target system's IP address. | [optional] 
**Details** | **String** | ID of event's details. | [optional] 
**Objects** | **[]String** | Objects the event is happening to. | [optional] 
**Operation** | **String** | Operation, or action, performed during the event. | [optional] 
**TechnicalName** | **String** | Event's normalized name. This normalized name always follows the pattern of 'objects_operation_status'. | [optional] 
**FirstName** | **String** | Identity's first name. | [optional] 
**LastName** | **String** | Identity's last name. | [optional] 
**Email** | **String** | Identity's primary email address. | [optional] 
**Phone** | **String** | Identity's phone number. | [optional] 
**Inactive** | **Boolean** | Indicates whether the identity is inactive. | [optional] [default to $false]
**Protected** | **Boolean** | Indicates whether the identity is protected. | [optional] [default to $false]
**EmployeeNumber** | **String** | Identity's employee number. | [optional] 
**Manager** | [**IdentityDocumentAllOfManager**](identity-document-all-of-manager) |  | [optional] 
**IsManager** | **Boolean** | Indicates whether the identity is a manager of other identities. | [optional] 
**IdentityProfile** | [**IdentityDocumentAllOfIdentityProfile**](identity-document-all-of-identity-profile) |  | [optional] 
**Disabled** | **Boolean** | Indicates whether the identity is disabled. | [optional] [default to $false]
**Locked** | **Boolean** | Indicates whether the identity is locked. | [optional] [default to $false]
**ProcessingState** | **String** | Identity's processing state. | [optional] 
**ProcessingDetails** | [**ProcessingDetails**](processing-details) |  | [optional] 
**Accounts** | [**[]BaseAccount**](base-account) | List of accounts associated with the identity. | [optional] 
**AccountCount** | **Int32** | Number of accounts associated with the identity. | [optional] 
**AppCount** | **Int32** | Number of applications the identity has access to. | [optional] 
**Access** | [**[]IdentityAccess**](identity-access) | List of access items assigned to the identity. | [optional] 
**AccessCount** | **Int32** | Number of access items assigned to the identity. | [optional] 
**RoleCount** | **Int32** | Number of roles assigned to the identity. | [optional] 
**AccessProfileCount** | **Int32** | Number of access profiles included with the role. | [optional] 
**SourceCount** | **Int32** | Number of sources the identity has accounts on. | [optional] 
**Owns** | [**Owns**](owns) | Access items the identity owns, grouped by type. | [optional] 
**OwnsCount** | **Int32** | Number of access items the identity owns. | [optional] 
**TagsCount** | **Int32** | Number of tags on the identity. | [optional] 
**VisibleSegments** | **[]String** | List of segments that the identity is in. | [optional] 
**VisibleSegmentCount** | **Int32** | Number of segments the identity is in. | [optional] 
**DimensionCount** | **Int32** | Number of dimensions in the role. | [optional] 
**RequireEndDate** | **Boolean** | Indicates whether a request for the role must have an end date. | [optional] [default to $false]
**AccessProfiles** | [**[]BaseAccessProfile**](base-access-profile) | Access profiles included with the role. | [optional] 
**Dimensional** | **Boolean** |  | [optional] [default to $false]
**DimensionSchemaAttributeCount** | **Int32** | Number of dimension attributes included with the role. | [optional] 
**DimensionSchemaAttributes** | [**[]RoleDocumentAllOfDimensionSchemaAttributes**](role-document-all-of-dimension-schema-attributes) | Dimension attributes included with the role. | [optional] 
**Dimensions** | [**[]RoleDocumentAllOfDimensions**](role-document-all-of-dimensions) |  | [optional] 
**WorkflowExecutionId** | **String** | ID of the workflow execution that the event belongs to. | [optional] 
**EventId** | **Int64** | Position of the event in the execution history of the workflow execution. | [optional] 
**WorkflowName** | **String** | Name of the workflow. | [optional] 
**WorkflowId** | **String** | ID of the workflow. | [optional] 
**WorkflowTest** | **Boolean** | Indicates whether the workflow execution was a test execution. | [optional] [default to $false]
**RequestId** | **String** | Backend ID that tracks a workflow request in the system. Provide this ID in a customer support ticket for debugging purposes. | [optional] 

## Examples

- Prepare the resource
```powershell
$SearchDocuments = Initialize-SearchDocuments  -Description Admin access `
 -Created 2022-02-07T20:13:31.640618296Z `
 -Modified 2018-06-25T20:22:28.104Z `
 -Synced 2022-02-07T20:13:32.104Z `
 -Enabled true `
 -Requestable true `
 -RequestCommentsRequired false `
 -Owner null `
 -Id b393f4e2-4785-4d7f-ab27-3a6b8ded4c81-3 `
 -Name Branch Manager Access `
 -AccessModelMetadata [{"key":"iscFederalClassifications","name":"Federal Classifications","type":"governance","multiselect":false,"objectTypes":["general"],"description":"Classification used by government organizations to specify the level of confidentiality for an access item.","value":"topSecret","valueName":"Top Secret"}] `
 -GlobalSegment true `
 -Owners [{"id":"2c9180a46faadee4016fb4e018c20639","type":"IDENTITY","name":"Support"}] `
 -AdditionalOwners null `
 -AccessRequestConfig null `
 -Source null `
 -Entitlements null `
 -EntitlementCount 3 `
 -Segments null `
 -SegmentCount 1 `
 -Tags ["TAG_1","TAG_2"] `
 -Apps null `
 -Pod pod01-useast1 `
 -Org org-name `
 -Type null `
 -Type ActivityTaskCompleted `
 -Index 44 `
 -Action AddEntitlement `
 -Stage Completed `
 -Status Completed `
 -Requester null `
 -Recipient null `
 -TrackingNumber 63f891e0735f4cc8bf1968144a1e7440 `
 -Errors null `
 -Warnings null `
 -Approvals null `
 -OriginalRequests null `
 -ExpansionItems null `
 -AccountRequests null `
 -RequestType REVOKE_ACCESS `
 -External 1788372067877283800 `
 -Sources smartsheet-test, airtable-v4, IdentityNow `
 -DisplayName Carol.Adams `
 -PrivilegeLevel null `
 -Inheritance null `
 -Jit false `
 -PermissionsTruncated false `
 -CloudGoverned false `
 -Privileged false `
 -Attribute groups `
 -Value 1733ff75-441e-4327-9bfc-3ac445fd8cd1 `
 -SourceSchemaObjectType group `
 -Schema group `
 -Hash c6fab95235584cca98a454a2f51e5683bc77d6a0 `
 -Attributes {task=sp:send-email, stepName=sendEmail, displayName=Send Email, technicalName=sendEmail, result={"status":"sent"}} `
 -TruncatedAttributes null `
 -ContainsDataAccess null `
 -ManuallyUpdatedFields null `
 -Permissions null `
 -Actor null `
 -Target null `
 -Stack tpe `
 -IpAddress 52.52.97.85 `
 -Details 73b65dfbed1842548c207432a18c84b0 `
 -Objects null `
 -Operation ADD `
 -TechnicalName ENTITLEMENT_ADD_PASSED `
 -FirstName Carol `
 -LastName Adams `
 -Email Carol.Adams@sailpointdemo.com `
 -Phone +1 440-527-3672 `
 -Inactive false `
 -Protected false `
 -EmployeeNumber 1a2a3d4e `
 -Manager null `
 -IsManager false `
 -IdentityProfile null `
 -Disabled false `
 -Locked false `
 -ProcessingState ERROR `
 -ProcessingDetails null `
 -Accounts null `
 -AccountCount 3 `
 -AppCount 2 `
 -Access null `
 -AccessCount 5 `
 -RoleCount 1 `
 -AccessProfileCount 1 `
 -SourceCount 3 `
 -Owns null `
 -OwnsCount 5 `
 -TagsCount null `
 -VisibleSegments [All Employees] `
 -VisibleSegmentCount 1 `
 -DimensionCount 0 `
 -RequireEndDate false `
 -AccessProfiles null `
 -Dimensional false `
 -DimensionSchemaAttributeCount 3 `
 -DimensionSchemaAttributes null `
 -Dimensions null `
 -WorkflowExecutionId b393f4e2-4785-4d7f-ab27-3a6b8ded4c81 `
 -EventId 3 `
 -WorkflowName Send Email `
 -WorkflowId d201c5d9-d37b-4a2f-af14-66414f39d568 `
 -WorkflowTest false `
 -RequestId 41e12a74fa7b4a6a98ae47887b64acdb
```

- Convert the resource to JSON
```powershell
$SearchDocuments | ConvertTo-JSON
```


[[Back to top]](#) 

