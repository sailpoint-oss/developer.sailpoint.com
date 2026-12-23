# LoadEntitlementTask

# LoadEntitlementTask

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | System-generated unique ID of the task this taskStatus represents | [optional] 
**Type** | **String** | Type of task this task represents | [optional] 
**Name** | **String** | The name of the task | [optional] 
**Description** | **String** | The description of the task | [optional] 
**Launcher** | **String** | The user who initiated the task | [optional] 
**Created** | **System.DateTime** | The creation date of the task | [optional] 
**Launched** | **System.DateTime** | The date when the task was started. This is null when the task has not started. | [optional] 
**Completed** | **System.DateTime** | The date when the task completed. This is null when the task has not completed. | [optional] 
**ParentName** | **String** | Name of the parent task. This is null when the task has no parent. | [optional] 
**Progress** | **String** | Current state of the task. This is null when no progress is reported. | [optional] 
**CompletionStatus** | **String** | Completion status of the task (for example SUCCESS or ERROR). This is null when the task has not completed. | [optional] 
**Messages** | **[]System.Collections.Hashtable** | Messages of the task, usually warnings or errors. | [optional] 
**Attributes** | **map[string]AnyType** | Extra attributes of the task. | [optional] 
**Returns** | [**[]LoadEntitlementTaskReturnsInner**](load-entitlement-task-returns-inner) | Return values from the task | [optional] 

## Examples

- Prepare the resource
```powershell
$LoadEntitlementTask = Initialize-LoadEntitlementTask  -Id ef38f94347e94562b5bb8424a56397d8 `
 -Type QUARTZ `
 -Name Cloud Group Aggregation `
 -Description Aggregate from the specified application `
 -Launcher John Doe `
 -Created 2020-07-11T21:23:15Z `
 -Launched 2020-07-11T21:23:15.200Z `
 -Completed null `
 -ParentName null `
 -Progress Initializing... `
 -CompletionStatus null `
 -Messages [] `
 -Attributes {"appId":"c31386cb18bb403cbb6df4c86294ff82"} `
 -Returns [{"displayLabel":"TASK_OUT_ACCOUNT_GROUP_AGGREGATION_APPLICATIONS","attributeName":"applications"},{"displayLabel":"TASK_OUT_ACCOUNT_GROUP_AGGREGATION_TOTAL","attributeName":"total"},{"displayLabel":"TASK_OUT_ACCOUNT_GROUP_AGGREGATION_CREATED","attributeName":"groupsCreated"},{"displayLabel":"TASK_OUT_ACCOUNT_GROUP_AGGREGATION_UPDATED","attributeName":"groupsUpdated"},{"displayLabel":"TASK_OUT_ACCOUNT_GROUP_AGGREGATION_DELETED","attributeName":"groupsDeleted"}]
```

- Convert the resource to JSON
```powershell
$LoadEntitlementTask | ConvertTo-JSON
```


[[Back to top]](#) 

