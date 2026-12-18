# ApprovalDecisionReference

# ApprovalDecisionReference

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | **String** | Type of the reviewer. | [optional] 
**Id** | **String** | ID of the reviewer. | [optional] 
**Name** | **String** | Display name of the reviewer. | [optional] 
**Decision** | **ManualWorkItemState** |  | [optional] 
**Members** | [**[]ApprovalDecisionReferenceMembersInner**](approval-decision-reference-members-inner) | Members of the reviewer group that took part in the decision. | [optional] 

## Examples

- Prepare the resource
```powershell
$ApprovalDecisionReference = Initialize-ApprovalDecisionReference  -Type IDENTITY `
 -Id 2c3780a46faadee4016fb4e018c20652 `
 -Name Allen Albertson `
 -Decision null `
 -Members null
```

- Convert the resource to JSON
```powershell
$ApprovalDecisionReference | ConvertTo-JSON
```


[[Back to top]](#) 

