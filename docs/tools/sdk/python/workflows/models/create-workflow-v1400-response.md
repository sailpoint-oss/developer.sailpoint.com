# CreateWorkflowV1400Response

# CreateWorkflowV1400Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**detail_code** | **str** | Fine-grained error code providing more detail of the error. | [optional] 
**tracking_id** | **str** | Unique tracking id for the error. | [optional] 
**messages** | [**[]ErrorMessageDto**](error-message-dto) | Generic localized reason for error | [optional] 
**causes** | [**[]ErrorMessageDto**](error-message-dto) | Plain-text descriptive reasons to provide additional detail to the text provided in the messages field | [optional] 
**message** | **str** | Summary of the validation error. | [optional] 
**details** | **map[string]object** | More information about the error. The keys depend on the error; for errors in steps, each value describes the step and its error. | [optional] 
**step** | **str** | Name of the workflow step that has the error, if the error is about one step. | [optional] 
\}

## Example

```python
from sailpoint.workflows.models.create_workflow_v1400_response import CreateWorkflowV1400Response

create_workflow_v1400_response = CreateWorkflowV1400Response(
detail_code='400.1 Bad Request Content',
tracking_id='e7eab60924f64aa284175b9fa3309599',
messages=[
                    sailpoint.workflows.models.error_message_dto.Error Message Dto(
                        locale = 'en-US', 
                        locale_origin = 'DEFAULT', 
                        text = 'The request was syntactically correct but its content is semantically invalid.', )
                    ],
causes=[
                    sailpoint.workflows.models.error_message_dto.Error Message Dto(
                        locale = 'en-US', 
                        locale_origin = 'DEFAULT', 
                        text = 'The request was syntactically correct but its content is semantically invalid.', )
                    ],
message='Workflow name already exists',
details={name=Send Email},
step='Send Email'
)

```
[[Back to top]](#) 

