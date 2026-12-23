# DataSegment

# DataSegment

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | The segment's ID. | [optional] 
**Name** | **String** | The segment's business name. | [optional] 
**Created** | **System.DateTime** | The time when the segment is created. | [optional] 
**Modified** | **System.DateTime** | The time when the segment is modified. | [optional] 
**Description** | **String** | The segment's optional description. | [optional] 
**Scopes** | [**[]Scope**](scope) | List of Scopes that are assigned to the segment | [optional] 
**MemberSelection** | [**[]Ref**](ref) | List of Identities that are assigned to the segment | [optional] 
**MemberFilter** | [**VisibilityCriteria**](visibility-criteria) |  | [optional] 
**Membership** | **MembershipType** |  | [optional] 
**Enabled** | **Boolean** | This boolean indicates whether the segment is currently active. Inactive segments have no effect. | [optional] [default to $false]
**Published** | **Boolean** | This boolean indicates whether the segment is being applied to the accounts. If unpublished its being actively modified to until published | [optional] [default to $false]
**HasCounterpart** | **Boolean** | Indicates whether the segment also exists in the other state: for a published segment, whether an unpublished draft exists, and for an unpublished segment, whether a published copy exists. Can be `null`, for example in the response of a create request. | [optional] [default to $false]

## Examples

- Prepare the resource
```powershell
$DataSegment = Initialize-DataSegment  -Id 0f11f2a4-7c94-4bf3-a2bd-742580fe3bde `
 -Name segment-xyz `
 -Created 2020-01-01T00:00Z `
 -Modified 2020-01-01T00:00Z `
 -Description This segment represents xyz `
 -Scopes [{"scope":"ENTITLEMENT","visibility":"SELECTION","scopeFilter":null,"scopeSelection":[{"type":"ENTITLEMENT","id":"34d73f611449463ea4fdcf02cda0c397"}]}] `
 -MemberSelection [{"type":"IDENTITY","id":"29cb6c061da843ea8be4b3125f248f2a"},{"type":"IDENTITY","id":"f7b1b8a35fed4fd4ad2982014e137e19"}] `
 -MemberFilter null `
 -Membership null `
 -Enabled true `
 -Published true `
 -HasCounterpart false
```

- Convert the resource to JSON
```powershell
$DataSegment | ConvertTo-JSON
```


[[Back to top]](#) 

