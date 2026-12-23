# BulkRejectRequestDTO

# BulkRejectRequestDTO

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ApprovalIds** | **[]String** | Array of Approval IDs (UUIDs) to be bulk rejected. At least one ID is required (400 otherwise). | [required]
**Comment** | **String** | Comment to include with the bulk reject request. Required; an empty or blank comment is rejected with 400. | [required]

## Examples

- Prepare the resource
```powershell
$BulkRejectRequestDTO = Initialize-BulkRejectRequestDTO  -ApprovalIds ["38453251-6be2-5f8f-df93-5ce19e295837","38453251-6be2-5f8f-df93-5ce19e295838"] `
 -Comment Bulk reject by admin
```

- Convert the resource to JSON
```powershell
$BulkRejectRequestDTO | ConvertTo-JSON
```


[[Back to top]](#) 

