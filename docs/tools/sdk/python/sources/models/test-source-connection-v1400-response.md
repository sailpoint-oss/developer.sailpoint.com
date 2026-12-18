# TestSourceConnectionV1400Response

# TestSourceConnectionV1400Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**detail_code** | **str** | Fine-grained error code providing more detail of the error. | [optional] 
**tracking_id** | **str** | Unique tracking ID of the error. | [optional] 
**messages** | [**[]ErrorMessageDto**](error-message-dto) | Generic localized reason for error | [optional] 
**causes** | [**[]ErrorMessageDto**](error-message-dto) | Plain-text descriptive reasons to provide additional detail to the text provided in the messages field | [optional] 
**error_name** | **str** | Name of the error. | [optional] 
**error_message** | **str** | Description of the error. | [optional] 
\}

## Example

```python
from sailpoint.sources.models.test_source_connection_v1400_response import TestSourceConnectionV1400Response

test_source_connection_v1400_response = TestSourceConnectionV1400Response(
detail_code='400.1 Bad Request Content',
tracking_id='d74eaa19716442758a47acde73a244a8',
messages=[
                    sailpoint.sources.models.error_message_dto.Error Message Dto(
                        locale = 'en-US', 
                        locale_origin = 'DEFAULT', 
                        text = 'The request was syntactically correct but its content is semantically invalid.', )
                    ],
causes=[
                    sailpoint.sources.models.error_message_dto.Error Message Dto(
                        locale = 'en-US', 
                        locale_origin = 'DEFAULT', 
                        text = 'The request was syntactically correct but its content is semantically invalid.', )
                    ],
error_name='NotFoundException',
error_message='Application with ID or name 2c9180835d191a86015d28455b4a2329 was not found.'
)

```
[[Back to top]](#) 

