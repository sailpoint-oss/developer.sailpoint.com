# ApprovalStatusDtoApproverCommentsInnerAuthor

# ApprovalStatusDtoApproverCommentsInnerAuthor

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**IdentityID** | **String** | Identity ID of the author. | [optional] 
**Name** | **String** | Display name of the author. | [optional] 

## Examples

- Prepare the resource
```powershell
$ApprovalStatusDtoApproverCommentsInnerAuthor = Initialize-ApprovalStatusDtoApproverCommentsInnerAuthor  -IdentityID 2c3780a46faadee4016fb4e018c20652 `
 -Name Allen Albertson
```

- Convert the resource to JSON
```powershell
$ApprovalStatusDtoApproverCommentsInnerAuthor | ConvertTo-JSON
```


[[Back to top]](#) 

