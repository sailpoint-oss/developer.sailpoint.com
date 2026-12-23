# PublishCustomUserLevelV1404Response

# PublishCustomUserLevelV1404Response

The error body that the user level service returns when the user level does not exist.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error_name** | **str** | The name of the error. | [optional] 
**error_message** | **str** | A description of the error. | [optional] 
**tracking_id** | **str** | Unique tracking id for the error. | [optional] 
\}

## Example

```python
from sailpoint.custom_user_levels.models.publish_custom_user_level_v1404_response import PublishCustomUserLevelV1404Response

publish_custom_user_level_v1404_response = PublishCustomUserLevelV1404Response(
error_name='NotFoundException',
error_message='Could not find user level [6e110911-5984-491b-be74-2707980a46a7]',
tracking_id='c41fcb8b9e8b40bcb30e9e61d49cad0d'
)

```
[[Back to top]](#) 

