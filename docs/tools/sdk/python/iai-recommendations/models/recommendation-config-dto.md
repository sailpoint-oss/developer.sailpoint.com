# RecommendationConfigDto

# RecommendationConfigDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**recommender_features** | **[]str** | List of identity attributes to use for calculating certification recommendations | [optional] 
**peer_group_percentage_threshold** | **float** | The percent value that the recommendation calculation must surpass to produce a YES recommendation | [optional] 
**revoke_over_days_not_used** | **int** | The number of days that an entitlement can stay unused before the recommendation calculation recommends that it is revoked. | [optional] 
**run_auto_select_once** | **bool** | If true, rulesRecommenderConfig will be refreshed with new programatically selected attribute and threshold values on the next pipeline run | [optional] [default to False]
**only_tune_threshold** | **bool** | If true, rulesRecommenderConfig will be refreshed with new programatically selected threshold values on the next pipeline run | [optional] [default to False]
\}

## Example

```python
from sailpoint.iai_recommendations.models.recommendation_config_dto import RecommendationConfigDto

recommendation_config_dto = RecommendationConfigDto(
recommender_features=["jobTitle","location","peer_group","department","active"],
peer_group_percentage_threshold=0.5,
revoke_over_days_not_used=90,
run_auto_select_once=False,
only_tune_threshold=False
)

```
[[Back to top]](#) 

