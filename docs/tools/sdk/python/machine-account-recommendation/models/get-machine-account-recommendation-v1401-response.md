# GetMachineAccountRecommendationV1401Response

# GetMachineAccountRecommendationV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.machine_account_recommendation.models.get_machine_account_recommendation_v1401_response import GetMachineAccountRecommendationV1401Response

get_machine_account_recommendation_v1401_response = GetMachineAccountRecommendationV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

