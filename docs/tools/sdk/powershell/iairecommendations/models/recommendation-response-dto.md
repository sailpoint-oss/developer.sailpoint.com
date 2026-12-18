# RecommendationResponseDto

# RecommendationResponseDto

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Responses** | [**[]RecommendationResponse**](recommendation-response) | The recommendations, one for each item of the request. | [optional] 

## Examples

- Prepare the resource
```powershell
$RecommendationResponseDto = Initialize-RecommendationResponseDto  -Responses null
```

- Convert the resource to JSON
```powershell
$RecommendationResponseDto | ConvertTo-JSON
```


[[Back to top]](#) 

