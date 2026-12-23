# BulkApproveEntitlementRecommendationResponse

# BulkApproveEntitlementRecommendationResponse

Response body for bulk-approving a set of entitlement recommendations. The root is an object, not an array.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**items** | [**[]BulkApproveEntitlementRecommendationResult**](bulk-approve-entitlement-recommendation-result) | One result per item in the request, in the same order. | [required]
\}

## Example

```python
from sailpoint.suggested_entitlement_description.models.bulk_approve_entitlement_recommendation_response import BulkApproveEntitlementRecommendationResponse

bulk_approve_entitlement_recommendation_response = BulkApproveEntitlementRecommendationResponse(
items=[{"id":"79db50d4-723c-4aa0-a824-83c2205d82d1","status":"SUCCESS","failedReason":null},{"id":"a1b2c3d4-e5f6-7890-abcd-ef1234567890","status":"FAILED","failedReason":"recommendation not found"}]
)

```
[[Back to top]](#) 

