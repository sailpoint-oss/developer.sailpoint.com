# UserLevelSummaryDTO

# UserLevelSummaryDTO

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | The unique identifier of the UserLevel. | [optional] 
**Name** | **String** | The human-readable name of the UserLevel. | [optional] 
**Description** | **String** | A human-readable description of the UserLevel. | [optional] 
**LegacyGroup** | **String** | The legacy group associated with the UserLevel, used for backward compatibility for the UserLevel id. | [optional] 
**RightSets** | [**[]RightSetDTO**](right-set-dto) | List of RightSets associated with the UserLevel. | [optional] 
**Custom** | **Boolean** | Indicates whether the UserLevel is custom. | [optional] [default to $true]
**AdminAssignable** | **Boolean** | Indicates whether the UserLevel is admin-assignable. | [optional] [default to $true]
**TranslatedName** | **String** | The translated name of the UserLevel. | [optional] 
**TranslatedGrant** | **String** | The translated grant message for the UserLevel. | [optional] 
**TranslatedRemove** | **String** | The translated remove message for the UserLevel. | [optional] 
**Owner** | [**OwnerReference**](owner-reference) |  | [optional] 
**Status** |  **Enum** [  "ACTIVE",    "DRAFT" ] | The status of the UserLevel. | [optional] 
**Created** | **System.DateTime** | The creation timestamp of the UserLevel. | [optional] 
**Modified** | **System.DateTime** | The last modification timestamp of the UserLevel. | [optional] 
**IdentityCount** | **Int32** | The number of identities that have the UserLevel. | [optional] 
**TranslatedDescription** | **String** | The translated description of the UserLevel. | [optional] 

## Examples

- Prepare the resource
```powershell
$UserLevelSummaryDTO = Initialize-UserLevelSummaryDTO  -Id beb02a57-010f-4c29-a6d2-fae9628bda73 `
 -Name Custom User Level Name `
 -Description This is a description of the CustomUserLevel. `
 -LegacyGroup ORG_ADMIN `
 -RightSets null `
 -Custom true `
 -AdminAssignable true `
 -TranslatedName Translated Custom User Level Name `
 -TranslatedGrant Grant Message `
 -TranslatedRemove Remove Message `
 -Owner null `
 -Status Active `
 -Created 2023-01-01T12:00Z `
 -Modified 2023-01-02T12:00Z `
 -IdentityCount 10 `
 -TranslatedDescription Translated description of the custom user level.
```

- Convert the resource to JSON
```powershell
$UserLevelSummaryDTO | ConvertTo-JSON
```


[[Back to top]](#) 

