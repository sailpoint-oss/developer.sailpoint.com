# Workflow

# Workflow

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | **String** | The name of the workflow | [optional] 
**Owner** | [**WorkflowBodyOwner**](workflow-body-owner) |  | [optional] 
**Description** | **String** | Description of what the workflow accomplishes | [optional] 
**Definition** | [**WorkflowDefinition**](workflow-definition) |  | [optional] 
**Enabled** | **Boolean** | Enable or disable the workflow.  Workflows cannot be created in an enabled state. | [optional] [default to $false]
**Trigger** | [**WorkflowTrigger**](workflow-trigger) |  | [optional] 
**Id** | **String** | Workflow ID. This is a UUID generated upon creation. | [optional] 
**ExecutionCount** | **Int32** | The number of times this workflow has been executed. | [optional] 
**FailureCount** | **Int32** | The number of times this workflow has failed during execution. | [optional] 
**Created** | **System.DateTime** | The date and time the workflow was created. | [optional] 
**Modified** | **System.DateTime** | The date and time the workflow was modified. | [optional] 
**ModifiedBy** | [**WorkflowModifiedBy**](workflow-modified-by) |  | [optional] 
**DailyExecutionCount** | **Int64** | The number of times this workflow has been executed today. Only returned by the list endpoint, unless `includeExecCount` is `false`. | [optional] 
**DailyExecutionCountWarningThreshold** | **Int64** | The daily execution count at which a runaway-workflow warning is raised. Only returned by the list endpoint, unless `includeExecCount` is `false`. | [optional] 
**DailyExecutionCountLimitThreshold** | **Int64** | The daily execution count at which the workflow is stopped. Only returned by the list endpoint, unless `includeExecCount` is `false`. | [optional] 
**Creator** | [**WorkflowAllOfCreator**](workflow-all-of-creator) |  | [optional] 

## Examples

- Prepare the resource
```powershell
$Workflow = Initialize-Workflow  -Name Send Email `
 -Owner null `
 -Description Send an email to the identity who's attributes changed. `
 -Definition null `
 -Enabled false `
 -Trigger null `
 -Id d201c5e9-d37b-4aff-af14-66414f39d569 `
 -ExecutionCount 2 `
 -FailureCount 0 `
 -Created 2022-01-10T16:06:16.636381447Z `
 -Modified 2023-12-05T15:18:27.699132301Z `
 -ModifiedBy null `
 -DailyExecutionCount 12 `
 -DailyExecutionCountWarningThreshold 5000 `
 -DailyExecutionCountLimitThreshold 10000 `
 -Creator null
```

- Convert the resource to JSON
```powershell
$Workflow | ConvertTo-JSON
```


[[Back to top]](#) 

