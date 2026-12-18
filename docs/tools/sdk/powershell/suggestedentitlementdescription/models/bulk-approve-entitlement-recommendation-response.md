# BulkApproveEntitlementRecommendationResponse

# BulkApproveEntitlementRecommendationResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Items** | [**[]BulkApproveEntitlementRecommendationResult**](bulk-approve-entitlement-recommendation-result) | One result per item in the request, in the same order. | [required]

## Examples

- Prepare the resource
```powershell
$BulkApproveEntitlementRecommendationResponse = Initialize-BulkApproveEntitlementRecommendationResponse  -Items [{"id":"79db50d4-723c-4aa0-a824-83c2205d82d1","status":"SUCCESS","failedReason":null},{"id":"a1b2c3d4-e5f6-7890-abcd-ef1234567890","status":"FAILED","failedReason":"recommendation not found"}]
```

- Convert the resource to JSON
```powershell
$BulkApproveEntitlementRecommendationResponse | ConvertTo-JSON
```


[[Back to top]](#) 

