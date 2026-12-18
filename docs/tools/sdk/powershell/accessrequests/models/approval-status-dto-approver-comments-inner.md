# ApprovalStatusDtoApproverCommentsInner

# ApprovalStatusDtoApproverCommentsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Comment** | **String** | The comment text. | [optional] 
**Author** | [**ApprovalStatusDtoApproverCommentsInnerAuthor**](approval-status-dto-approver-comments-inner-author) |  | [optional] 
**CreatedDate** | **System.DateTime** | When the comment was added. | [optional] 

## Examples

- Prepare the resource
```powershell
$ApprovalStatusDtoApproverCommentsInner = Initialize-ApprovalStatusDtoApproverCommentsInner  -Comment Approved for the Q3 project. `
 -Author null `
 -CreatedDate 2024-03-07T05:00Z
```

- Convert the resource to JSON
```powershell
$ApprovalStatusDtoApproverCommentsInner | ConvertTo-JSON
```


[[Back to top]](#) 

