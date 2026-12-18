# WorkflowValidationError

# WorkflowValidationError

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Message** | **String** | Summary of the validation error. | [optional] 
**Details** | **map[string]AnyType** | More information about the error. The keys depend on the error; for errors in steps, each value describes the step and its error. | [optional] 
**Step** | **String** | Name of the workflow step that has the error, if the error is about one step. | [optional] 

## Examples

- Prepare the resource
```powershell
$WorkflowValidationError = Initialize-WorkflowValidationError  -Message Workflow name already exists `
 -Details {"name":"Send Email"} `
 -Step Send Email
```

- Convert the resource to JSON
```powershell
$WorkflowValidationError | ConvertTo-JSON
```


[[Back to top]](#) 

