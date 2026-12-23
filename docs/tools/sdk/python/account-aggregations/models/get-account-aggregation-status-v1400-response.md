# GetAccountAggregationStatusV1400Response

# GetAccountAggregationStatusV1400Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.account_aggregations.models.get_account_aggregation_status_v1400_response import GetAccountAggregationStatusV1400Response

get_account_aggregation_status_v1400_response = GetAccountAggregationStatusV1400Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

