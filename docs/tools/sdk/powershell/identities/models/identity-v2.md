# IdentityV2

# IdentityV2

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | System-generated unique ID of the identity. | [optional] 
**Name** | **String** | Display name of the identity. | [optional] 
**Alias** | **String** | Alternate unique identifier of the identity. Equivalent to the account name on the authoritative source. | [optional] 
**Type** | **String** | The identity type. | [optional] 
**EmailAddress** | **String** | Email address of the identity. | [optional] 
**IdentityStatus** | **String** | The identity's status in the system. | [optional] 
**ProcessingState** | **String** | The processing state of the identity. | [optional] 
**Protected** | **Boolean** | Whether the identity is protected from accidental deletion or modification. | [optional] [default to $false]
**Correlated** | **Boolean** | Whether the identity is correlated to an authoritative account. | [optional] [default to $false]
**Inactive** | **Boolean** | Whether the identity is inactive. | [optional] [default to $false]
**IsManager** | **Boolean** | Whether this identity is a manager of another identity. | [optional] [default to $false]
**Locked** | **Boolean** | Whether the identity is locked. | [optional] [default to $false]
**Disabled** | **Boolean** | Whether the identity is disabled. | [optional] [default to $false]
**Manager** | [**IdentityV2Manager**](identity-v2-manager) |  | [optional] 
**LifecycleState** | [**LifecycleStateDto**](lifecycle-state-dto) | Lifecycle state name and whether that state was set manually. | [optional] 
**Created** | **System.DateTime** | Creation date of the identity. | [optional] 
**Modified** | **System.DateTime** | Last modification date of the identity. | [optional] 
**Synced** | **System.DateTime** | Last time the identity was synchronized to search. | [optional] 
**LastRefresh** | **System.DateTime** | The last time the identity was refreshed by the system. | [optional] 
**PrivilegeLevel** | [**IdentityV2PrivilegeLevel**](identity-v2-privilege-level) |  | [optional] 
**FirstName** | **String** | First name of the identity. | [optional] 
**LastName** | **String** | Last name of the identity. | [optional] 
**DisplayName** | **String** | Display name of the identity. | [optional] 
**Email** | **String** | Primary email address of the identity. | [optional] 
**Phone** | **String** | Phone number of the identity. | [optional] 
**Status** | **String** | Status of the identity in SailPoint. | [optional] 
**EmployeeNumber** | **String** | Employee number of the identity. | [optional] 
**AccessCount** | **Int32** | Number of access items assigned to the identity. | [optional] 
**EntitlementCount** | **Int32** | Number of entitlements assigned to the identity. | [optional] 
**TagsCount** | **Int32** | Number of tags on the identity. | [optional] 
**RoleCount** | **Int32** | Number of roles assigned to the identity. | [optional] 
**AccountCount** | **Int32** | Number of accounts of the identity. | [optional] 
**AccessProfileCount** | **Int32** | Number of access profiles assigned to the identity. | [optional] 
**IdentityProfile** | [**IdentityV2IdentityProfile**](identity-v2-identity-profile) |  | [optional] 
**Source** | [**IdentityV2Source**](identity-v2-source) |  | [optional] 
**Owns** | **map[string]AnyType** | Objects that the identity owns, grouped by object type (for example sources, entitlements, accessProfiles, roles, apps, governanceGroups). Each group is a list of references. | [optional] 
**Attributes** | **map[string]AnyType** | Map of the identity attributes of the identity. | [optional] 
**Tags** | **[]String** | Tags on the identity. | [optional] 
**Pod** | **String** | Name of the pod of the tenant. | [optional] 
**Org** | **String** | Name of the tenant. | [optional] 
**VisibleSegments** | **[]String** | IDs of the segments that the identity is in. | [optional] 
**Access** | **[]System.Collections.Hashtable** | Access items (roles, access profiles, entitlements) assigned to the identity. | [optional] 
**Accounts** | **[]System.Collections.Hashtable** | Accounts of the identity. | [optional] 
**Apps** | **[]System.Collections.Hashtable** | Applications that the identity has access to. | [optional] 

## Examples

- Prepare the resource
```powershell
$IdentityV2 = Initialize-IdentityV2  -Id 01f04e428c484542a241dc89c303b178 `
 -Name John Mathews `
 -Alias john.mathews `
 -Type HUMAN `
 -EmailAddress john.mathews@example.com `
 -IdentityStatus ACTIVE `
 -ProcessingState OK `
 -Protected false `
 -Correlated true `
 -Inactive false `
 -IsManager true `
 -Locked false `
 -Disabled false `
 -Manager null `
 -LifecycleState null `
 -Created 2023-01-03T21:16:22.432Z `
 -Modified 2023-01-03T21:16:22.432Z `
 -Synced 2023-01-03T21:16:22.432Z `
 -LastRefresh 2020-11-22T15:42:31.123Z `
 -PrivilegeLevel null `
 -FirstName John `
 -LastName Mathews `
 -DisplayName John Mathews `
 -Email john.mathews@example.com `
 -Phone +1 440-527-3672 `
 -Status UNREGISTERED `
 -EmployeeNumber 1a2a3d4e `
 -AccessCount 5 `
 -EntitlementCount 10 `
 -TagsCount 1 `
 -RoleCount 1 `
 -AccountCount 3 `
 -AccessProfileCount 1 `
 -IdentityProfile null `
 -Source null `
 -Owns {"sources":[{"id":"2c91808b6e9e6fb8016eec1a2b6f7b5f","name":"ODS-HR-Employees"}]} `
 -Attributes {"uid":"john.mathews","firstname":"John","lastname":"Mathews","email":"john.mathews@example.com","cloudStatus":"UNREGISTERED","identityState":"ACTIVE"} `
 -Tags ["TAG_1"] `
 -Pod stg01-useast1 `
 -Org acme `
 -VisibleSegments ["All Employees"] `
 -Access [{"id":"2c918087682f9a86016839c050861ab1","name":"CN=Information Access,OU=test,OU=test-service,DC=TestAD,DC=local","type":"ENTITLEMENT"}] `
 -Accounts [{"id":"2c91808b6e9e6fb8016eec1a2b6f7b5f","name":"john.mathews","source":{"id":"2c91808b6e9e6fb8016eec1a2b6f7b5f","name":"ODS-HR-Employees"}}] `
 -Apps [{"id":"2c91808b6e9e6fb8016eec1a2b6f7b5f","name":"Workday"}]
```

- Convert the resource to JSON
```powershell
$IdentityV2 | ConvertTo-JSON
```


[[Back to top]](#) 

