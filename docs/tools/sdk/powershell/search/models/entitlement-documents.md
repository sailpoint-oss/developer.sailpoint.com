# EntitlementDocuments

# EntitlementDocuments

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | ID of the referenced object. | [required]
**Name** | **String** | The human readable name of the referenced object. | [required]
**Modified** | **System.DateTime** | ISO-8601 date-time referring to the time when the object was last modified. | [optional] 
**Synced** | **String** | ISO-8601 date-time referring to the date-time when object was queued to be synced into search database for use in the search API.   This date-time changes anytime there is an update to the object, which triggers a synchronization event being sent to the search database.  There may be some delay between the `synced` time and the time when the updated data is actually available in the search API.  | [optional] 
**DisplayName** | **String** | Entitlement's display name. | [optional] 
**Description** | **String** | Entitlement's description. | [optional] 
**Owner** | [**EntitlementDocumentAllOfOwner**](entitlement-document-all-of-owner) |  | [optional] 
**Owners** | [**[]OwnerReference**](owner-reference) | Owners of the object. | [optional] 
**AccessModelMetadata** | [**[]Accessmodelmetadataitem**](accessmodelmetadataitem) | Access model metadata values assigned to the object. | [optional] 
**GlobalSegment** | **Boolean** | Indicates whether the object is visible to all identities, regardless of segments. | [optional] [default to $false]
**AccessRequestConfig** | [**AccessRequestConfig**](access-request-config) |  | [optional] 
**PrivilegeLevel** | [**Privilegelevel**](privilegelevel) |  | [optional] 
**Inheritance** | [**EntitlementDocumentAllOfInheritance**](entitlement-document-all-of-inheritance) |  | [optional] 
**Jit** | **Boolean** | Indicates whether the entitlement is granted just in time (JIT). | [optional] [default to $false]
**PermissionsTruncated** | **Boolean** | Indicates whether the `permissions` list was truncated because it is too large. | [optional] [default to $false]
**Source** | [**EntitlementDocumentAllOfSource**](entitlement-document-all-of-source) |  | [optional] 
**Segments** | [**[]BaseSegment**](base-segment) | Segments with the entitlement. | [optional] 
**SegmentCount** | **Int32** | Number of segments with the role. | [optional] 
**Requestable** | **Boolean** | Indicates whether the entitlement is requestable. | [optional] [default to $false]
**CloudGoverned** | **Boolean** | Indicates whether the entitlement is cloud governed. | [optional] [default to $false]
**Created** | **System.DateTime** | ISO-8601 date-time referring to the time when the object was created. | [optional] 
**Privileged** | **Boolean** | Indicates whether the entitlement is privileged. | [optional] [default to $false]
**Tags** | **[]String** | Tags that have been applied to the object. | [optional] 
**Attribute** | **String** | Attribute information for the entitlement. | [optional] 
**Value** | **String** | Value of the entitlement. | [optional] 
**SourceSchemaObjectType** | **String** | Source schema object type of the entitlement. | [optional] 
**Schema** | **String** | Schema type of the entitlement. | [optional] 
**Hash** | **String** | Read-only calculated hash value of an entitlement. | [optional] 
**Attributes** | **map[string]AnyType** | Attributes of the entitlement. | [optional] 
**TruncatedAttributes** | **[]String** | Truncated attributes of the entitlement. | [optional] 
**ContainsDataAccess** | **Boolean** | Indicates whether the entitlement contains data access. | [optional] [default to $false]
**ManuallyUpdatedFields** | [**EntitlementDocumentAllOfManuallyUpdatedFields**](entitlement-document-all-of-manually-updated-fields) |  | [optional] 
**Permissions** | [**[]EntitlementDocumentAllOfPermissions**](entitlement-document-all-of-permissions) |  | [optional] 
**Pod** | **String** | Name of the pod. | [optional] 
**Org** | **String** | Name of the tenant. | [optional] 
**Type** | **DocumentType** |  | [optional] 
**Type** | **DocumentType** |  | [optional] 
**Index** | **String** | Internal metadata field. This field is for SailPoint internal use only and is subject to change without notice. Do not rely on it in your integrations. | [optional] 

## Examples

- Prepare the resource
```powershell
$EntitlementDocuments = Initialize-EntitlementDocuments  -Id 2c91808375d8e80a0175e1f88a575222 `
 -Name john.doe `
 -Modified 2018-06-25T20:22:28.104Z `
 -Synced null `
 -DisplayName Admin `
 -Description Provides full access to all APIs in Amazon Mechanical Turk. `
 -Owner null `
 -Owners [{"id":"2c9180a46faadee4016fb4e018c20639","type":"IDENTITY","name":"Support"}] `
 -AccessModelMetadata [{"key":"iscFederalClassifications","name":"Federal Classifications","type":"governance","multiselect":false,"objectTypes":["general"],"description":"Classification used by government organizations to specify the level of confidentiality for an access item.","value":"topSecret","valueName":"Top Secret"}] `
 -GlobalSegment true `
 -AccessRequestConfig null `
 -PrivilegeLevel null `
 -Inheritance null `
 -Jit false `
 -PermissionsTruncated false `
 -Source null `
 -Segments null `
 -SegmentCount 1 `
 -Requestable false `
 -CloudGoverned false `
 -Created 2018-06-25T20:22:28.104Z `
 -Privileged false `
 -Tags ["TAG_1","TAG_2"] `
 -Attribute groups `
 -Value 1733ff75-441e-4327-9bfc-3ac445fd8cd1 `
 -SourceSchemaObjectType group `
 -Schema group `
 -Hash c6fab95235584cca98a454a2f51e5683bc77d6a0 `
 -Attributes null `
 -TruncatedAttributes null `
 -ContainsDataAccess null `
 -ManuallyUpdatedFields null `
 -Permissions null `
 -Pod pod01-useast1 `
 -Org org-name `
 -Type null `
 -Type null `
 -Index 44
```

- Convert the resource to JSON
```powershell
$EntitlementDocuments | ConvertTo-JSON
```


[[Back to top]](#) 

