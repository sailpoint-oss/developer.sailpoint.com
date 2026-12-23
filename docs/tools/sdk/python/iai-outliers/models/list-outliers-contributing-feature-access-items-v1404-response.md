# ListOutliersContributingFeatureAccessItemsV1404Response

# ListOutliersContributingFeatureAccessItemsV1404Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error_name** | **str** | The name of the error. | [optional] 
**error_message** | **str** | A description of the error. | [optional] 
**tracking_id** | **str** | Unique tracking id for the error. | [optional] 
\}

## Example

```python
from sailpoint.iai_outliers.models.list_outliers_contributing_feature_access_items_v1404_response import ListOutliersContributingFeatureAccessItemsV1404Response

list_outliers_contributing_feature_access_items_v1404_response = ListOutliersContributingFeatureAccessItemsV1404Response(
error_name='NotFoundException',
error_message='RESTEASY003870 Unable to extract parameter from http request',
tracking_id='e7eab60924f64aa284175b9fa3309599'
)

```
[[Back to top]](#) 

