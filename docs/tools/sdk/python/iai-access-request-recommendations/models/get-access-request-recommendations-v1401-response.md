# GetAccessRequestRecommendationsV1401Response

# GetAccessRequestRecommendationsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.iai_access_request_recommendations.models.get_access_request_recommendations_v1401_response import GetAccessRequestRecommendationsV1401Response

get_access_request_recommendations_v1401_response = GetAccessRequestRecommendationsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

