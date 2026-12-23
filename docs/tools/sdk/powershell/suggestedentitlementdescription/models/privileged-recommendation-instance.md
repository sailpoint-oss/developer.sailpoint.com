# PrivilegedRecommendationInstance

# PrivilegedRecommendationInstance

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | The unique identifier for this entitlement instance. | [optional] 
**EntitlementId** | **String** | The ID of the entitlement. | [optional] 
**EntitlementName** | **String** | The name of the entitlement. | [optional] 
**Attribute** | **String** | The entitlement attribute name. | [optional] 
**SourceId** | **String** | The ID of the source that owns this entitlement. | [optional] 
**SourceName** | **String** | The display name of the source. | [optional] 
**Type** | **String** | The entitlement type. | [optional] 
**Value** | **String** | The entitlement value or distinguished name. | [optional] 
**Status** | **String** | The current review status of this instance. | [optional] 
**PrivilegeLevel** | **String** | The currently assigned privilege level, if any. | [optional] 
**Description** | **String** | The current description of the entitlement, if one exists. | [optional] 
**RecommendedAt** | **System.DateTime** | The timestamp when this instance was recommended. | [optional] 
**SourceOwnerId** | **String** | The ID of the identity that owns the source of the entitlement. | [optional] 
**EntitlementOwnerName** | **String** | The name of the owner of the entitlement. It is null when the entitlement has no owner. | [optional] 

## Examples

- Prepare the resource
```powershell
$PrivilegedRecommendationInstance = Initialize-PrivilegedRecommendationInstance  -Id d6127d2c-bd62-4217-b187-e4b28f328080 `
 -EntitlementId 22700ab6-4f7c-356c-a107-8c21a3134ccc `
 -EntitlementName Domain Admins `
 -Attribute memberOf `
 -SourceId 2c9180877a7c8e88017a7d1234567890 `
 -SourceName AD Corp `
 -Type group `
 -Value CN=Domain Admins,CN=Users,DC=corp,DC=example,DC=com `
 -Status suggested `
 -PrivilegeLevel high `
 -Description Grants full administrative access to the domain. `
 -RecommendedAt 2026-03-01T00:00Z `
 -SourceOwnerId 58879a6e685b447b9470ba0b56e7a08f `
 -EntitlementOwnerName Adam Kennedy
```

- Convert the resource to JSON
```powershell
$PrivilegedRecommendationInstance | ConvertTo-JSON
```


[[Back to top]](#) 

