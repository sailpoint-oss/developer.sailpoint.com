# ApprovalItemDetails

# ApprovalItemDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | The approval item's ID | [optional] 
**Account** | **String** | The account referenced by the approval item | [optional] 
**Application** | **String** | The name of the application/source | [optional] 
**Name** | **String** | The attribute's name | [optional] 
**Operation** | **String** | The attribute's operation | [optional] 
**Value** | **String** | The attribute's value | [optional] 
**State** | [**WorkItemState**](work-item-state) |  | [optional] 
**ReviewerComment** | **String** | Comment that the reviewer added when deciding this approval item. Null when there is no comment. | [optional] 
**ReviewerCommentDate** | **System.DateTime** | When the reviewer added the comment. Null when there is no comment. | [optional] 

## Examples

- Prepare the resource
```powershell
$ApprovalItemDetails = Initialize-ApprovalItemDetails  -Id 2c9180835d2e5168015d32f890ca1581 `
 -Account john.smith `
 -Application Active Directory `
 -Name emailAddress `
 -Operation update `
 -Value a@b.com `
 -State null `
 -ReviewerComment Approved for the Q3 project. `
 -ReviewerCommentDate 2024-03-07T05:00Z
```

- Convert the resource to JSON
```powershell
$ApprovalItemDetails | ConvertTo-JSON
```


[[Back to top]](#) 

