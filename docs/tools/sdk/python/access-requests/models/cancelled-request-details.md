# CancelledRequestDetails

# CancelledRequestDetails

Provides additional details for a request that has been cancelled.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**comment** | **str** | Comment made by the owner when cancelling the associated request. | [optional] 
**owner** | [**IdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**modified** | **datetime** | Date comment was added by the owner when cancelling the associated request. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.cancelled_request_details import CancelledRequestDetails

cancelled_request_details = CancelledRequestDetails(
comment='This request must be cancelled.',
owner=sailpoint.access_requests.models.identity_reference_with_email.Identity Reference With Email(
                    type = 'IDENTITY', 
                    id = '2c3780a46faadee4016fb4e018c20652', 
                    name = 'Allen Albertson', 
                    email = 'allen.albertson@example.com', ),
modified='2019-12-20T09:17:12.192Z'
)

```
[[Back to top]](#) 

