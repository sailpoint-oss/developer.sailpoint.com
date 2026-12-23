# AccessProfileDocuments

# AccessProfileDocuments

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Description** | **String** | Access item's description. | [optional] 
**Created** | **System.DateTime** | ISO-8601 date-time referring to the time when the object was created. | [optional] 
**Modified** | **System.DateTime** | ISO-8601 date-time referring to the time when the object was last modified. | [optional] 
**Synced** | **System.DateTime** | ISO-8601 date-time referring to the date-time when object was queued to be synced into search database for use in the search API.   This date-time changes anytime there is an update to the object, which triggers a synchronization event being sent to the search database.  There may be some delay between the `synced` time and the time when the updated data is actually available in the search API.  | [optional] 
**Enabled** | **Boolean** | Indicates whether the access item is currently enabled. | [optional] [default to $false]
**Requestable** | **Boolean** | Indicates whether the access item can be requested. | [optional] [default to $true]
**RequestCommentsRequired** | **Boolean** | Indicates whether comments are required for requests to access the item. | [optional] [default to $false]
**Owner** | [**BaseAccessOwner**](base-access-owner) |  | [optional] 
**Id** | **String** | Access profile's ID. | [required]
**Name** | **String** | Access profile's name. | [required]
**AccessModelMetadata** | [**[]Accessmodelmetadataitem**](accessmodelmetadataitem) | Access model metadata values assigned to the object. | [optional] 
**GlobalSegment** | **Boolean** | Indicates whether the object is visible to all identities, regardless of segments. | [optional] [default to $false]
**Owners** | [**[]OwnerReference**](owner-reference) | Owners of the object. | [optional] 
**AdditionalOwners** | [**[]OwnerReference**](owner-reference) | Additional owners of the access profile. | [optional] 
**AccessRequestConfig** | [**AccessRequestConfig**](access-request-config) |  | [optional] 
**Source** | [**AccessProfileDocumentAllOfSource**](access-profile-document-all-of-source) |  | [optional] 
**Entitlements** | [**[]BaseEntitlement**](base-entitlement) | Entitlements the access profile has access to. | [optional] 
**EntitlementCount** | **Int32** | Number of entitlements. | [optional] 
**Segments** | [**[]BaseSegment**](base-segment) | Segments with the access profile. | [optional] 
**SegmentCount** | **Int32** | Number of segments with the access profile. | [optional] 
**Tags** | **[]String** | Tags that have been applied to the object. | [optional] 
**Apps** | [**[]AccessApps**](access-apps) | Applications with the access profile | [optional] 
**Pod** | **String** | Name of the pod. | [optional] 
**Org** | **String** | Name of the tenant. | [optional] 
**Type** | **DocumentType** |  | [optional] 
**Type** | **DocumentType** |  | [optional] 
**Index** | **String** | Internal metadata field. This field is for SailPoint internal use only and is subject to change without notice. Do not rely on it in your integrations. | [optional] 

## Examples

- Prepare the resource
```powershell
$AccessProfileDocuments = Initialize-AccessProfileDocuments  -Description Admin access `
 -Created 2018-06-25T20:22:28.104Z `
 -Modified 2018-06-25T20:22:28.104Z `
 -Synced 2018-06-25T20:22:33.104Z `
 -Enabled true `
 -Requestable true `
 -RequestCommentsRequired false `
 -Owner null `
 -Id 2c9180825a6c1adc015a71c9023f0818 `
 -Name Cloud Eng `
 -AccessModelMetadata [{"key":"iscFederalClassifications","name":"Federal Classifications","type":"governance","multiselect":false,"objectTypes":["general"],"description":"Classification used by government organizations to specify the level of confidentiality for an access item.","value":"topSecret","valueName":"Top Secret"}] `
 -GlobalSegment true `
 -Owners [{"id":"2c9180a46faadee4016fb4e018c20639","type":"IDENTITY","name":"Support"}] `
 -AdditionalOwners null `
 -AccessRequestConfig null `
 -Source null `
 -Entitlements null `
 -EntitlementCount 5 `
 -Segments null `
 -SegmentCount 1 `
 -Tags ["TAG_1","TAG_2"] `
 -Apps null `
 -Pod pod01-useast1 `
 -Org org-name `
 -Type null `
 -Type null `
 -Index 44
```

- Convert the resource to JSON
```powershell
$AccessProfileDocuments | ConvertTo-JSON
```


[[Back to top]](#) 

