# ProcessingDetails

# ProcessingDetails

Details of the last processing failure of an identity.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**var_date** | **datetime** | When the processing failed. | [optional] 
**stage** | **str** | The processing stage in which the failure happened. | [optional] 
**retry_count** | **int** | How many times processing was retried. | [optional] 
**stack_trace** | **str** | Stack trace of the processing error. | [optional] 
**message** | **str** | Message of the processing error. | [optional] 
\}

## Example

```python
from sailpoint.identities.models.processing_details import ProcessingDetails

processing_details = ProcessingDetails(
var_date='2018-06-25T20:22:28.104Z',
stage='In Process',
retry_count=0,
stack_trace='<stack trace>',
message='<message>'
)

```
[[Back to top]](#) 

