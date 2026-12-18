# StartLauncherV1401Response

# StartLauncherV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **str** | A message describing the error. Returned when the token is missing or not valid. | [optional] 
**detail_code** | **str** | Fine-grained error code that gives more detail about the error. | [optional] 
**tracking_id** | **str** | Unique tracking id for the error. | [optional] 
**status_code** | **int** | The HTTP status code of the response. | [optional] 
**messages** | [**[]ErrorMessageDto**](error-message-dto) | Generic localized reason for the error. | [optional] 
\}

## Example

```python
from sailpoint.launchers.models.start_launcher_v1401_response import StartLauncherV1401Response

start_launcher_v1401_response = StartLauncherV1401Response(
error='JWT validation failed: JWT is expired',
detail_code='unauthorized: Unauthorized',
tracking_id='e7eab60924f64aa284175b9fa3309599',
status_code=401,
messages=[
                    sailpoint.launchers.models.error_message_dto.Error Message Dto(
                        locale = 'en-US', 
                        locale_origin = 'DEFAULT', 
                        text = 'The request was syntactically correct but its content is semantically invalid.', )
                    ]
)

```
[[Back to top]](#) 

