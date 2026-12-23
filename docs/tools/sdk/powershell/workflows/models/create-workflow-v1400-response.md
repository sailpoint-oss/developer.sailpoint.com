# CreateWorkflowV1400Response

# CreateWorkflowV1400Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**DetailCode** | **String** | Fine-grained error code providing more detail of the error. | [optional] 
**TrackingId** | **String** | Unique tracking id for the error. | [optional] 
**Messages** | [**[]ErrorMessageDto**](error-message-dto) | Generic localized reason for error | [optional] 
**Causes** | [**[]ErrorMessageDto**](error-message-dto) | Plain-text descriptive reasons to provide additional detail to the text provided in the messages field | [optional] 
**Message** | **String** | Summary of the validation error. | [optional] 
**Details** | **map[string]AnyType** | More information about the error. The keys depend on the error; for errors in steps, each value describes the step and its error. | [optional] 
**Step** | **String** | Name of the workflow step that has the error, if the error is about one step. | [optional] 

## Examples

- Prepare the resource
```powershell
$CreateWorkflowV1400Response = Initialize-CreateWorkflowV1400Response  -DetailCode 400.1 Bad Request Content `
 -TrackingId e7eab60924f64aa284175b9fa3309599 `
 -Messages null `
 -Causes null `
 -Message Workflow name already exists `
 -Details {name=Send Email} `
 -Step Send Email
```

- Convert the resource to JSON
```powershell
$CreateWorkflowV1400Response | ConvertTo-JSON
```


[[Back to top]](#) 

