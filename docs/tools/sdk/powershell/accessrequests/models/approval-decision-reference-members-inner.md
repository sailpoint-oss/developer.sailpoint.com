# ApprovalDecisionReferenceMembersInner

# ApprovalDecisionReferenceMembersInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | **String** | Type of the member. | [optional] 
**Id** | **String** | ID of the member. | [optional] 
**Name** | **String** | Display name of the member. | [optional] 

## Examples

- Prepare the resource
```powershell
$ApprovalDecisionReferenceMembersInner = Initialize-ApprovalDecisionReferenceMembersInner  -Type IDENTITY `
 -Id 2c3780a46faadee4016fb4e018c20652 `
 -Name Allen Albertson
```

- Convert the resource to JSON
```powershell
$ApprovalDecisionReferenceMembersInner | ConvertTo-JSON
```


[[Back to top]](#) 

