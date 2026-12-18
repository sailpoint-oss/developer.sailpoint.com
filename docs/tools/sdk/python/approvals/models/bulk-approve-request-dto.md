# BulkApproveRequestDTO

# BulkApproveRequestDTO

BulkApproveRequestDTO is the input struct that represents the request body required to facilitate a bulk approval action for a set of generic approval requests.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**approval_ids** | **[]str** | Array of Approval IDs (UUIDs) to be bulk approved. At least one ID is required (400 otherwise). | [required]
**comment** | **str** | Comment to include with the bulk approval request. Required; an empty or blank comment is rejected with 400. | [required]
**additional_attributes** | **map[string]object** | Additional attributes to include with the bulk approval request | [optional] 
\}

## Example

```python
from sailpoint.approvals.models.bulk_approve_request_dto import BulkApproveRequestDTO

bulk_approve_request_dto = BulkApproveRequestDTO(
approval_ids=["38453251-6be2-5f8f-df93-5ce19e295837","38453251-6be2-5f8f-df93-5ce19e295838"],
comment='Bulk approved by admin for monthly review',
additional_attributes={"source":"automation","urgency":"high"}
)

```
[[Back to top]](#) 

