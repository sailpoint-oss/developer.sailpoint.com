# LauncherError

# LauncherError

The error body that the launcher service returns.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**detail_code** | **str** | Fine-grained error code that gives more detail about the error. | [optional] 
**tracking_id** | **str** | Unique tracking id for the error. | [optional] 
**status_code** | **int** | The HTTP status code of the response. | [optional] 
**messages** | [**[]ErrorMessageDto**](error-message-dto) | Generic localized reason for the error. | [optional] 
\}

## Example

```python
from sailpoint.launchers.models.launcher_error import LauncherError

launcher_error = LauncherError(
detail_code='request is invalid: Bad Request',
tracking_id='e7eab60924f64aa284175b9fa3309599',
status_code=400,
messages=[
                    sailpoint.launchers.models.error_message_dto.Error Message Dto(
                        locale = 'en-US', 
                        locale_origin = 'DEFAULT', 
                        text = 'The request was syntactically correct but its content is semantically invalid.', )
                    ]
)

```
[[Back to top]](#) 

