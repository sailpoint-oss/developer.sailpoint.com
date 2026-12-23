# BulkCancelRequestDTO

# BulkCancelRequestDTO

BulkCancelRequestDTO is the input struct that represents the request body required to facilitate a bulk cancellation action for a set of generic approval requests.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**approval_ids** | **[]str** | Array of Approval IDs (UUIDs) to be bulk cancelled. At least one ID is required (400 otherwise). | [required]
**comment** | **str** | Comment to include with the bulk cancellation request. Required; an empty or blank comment is rejected with 400. | [required]
\}

## Example

```python
from sailpoint.approvals.models.bulk_cancel_request_dto import BulkCancelRequestDTO

bulk_cancel_request_dto = BulkCancelRequestDTO(
approval_ids=["38453251-6be2-5f8f-df93-5ce19e295837","38453251-6be2-5f8f-df93-5ce19e295838"],
comment='Bulk cancellation by admin'
)

```
[[Back to top]](#) 

