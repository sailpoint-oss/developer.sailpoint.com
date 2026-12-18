# BulkCancelRequestDTO

# BulkCancelRequestDTO

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**approvalIds** | `Array<string>` | Array of Approval IDs (UUIDs) to be bulk cancelled. At least one ID is required (400 otherwise). | [default to undefined]
**comment** | `string` | Comment to include with the bulk cancellation request. Required; an empty or blank comment is rejected with 400. | [default to undefined]

