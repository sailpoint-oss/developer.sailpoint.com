# LoadEntitlementTask

# LoadEntitlementTask


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | System-generated unique ID of the task this taskStatus represents | [optional] 
**type** | **str** | Type of task this task represents | [optional] 
**name** | **str** | The name of the task | [optional] 
**description** | **str** | The description of the task | [optional] 
**launcher** | **str** | The user who initiated the task | [optional] 
**created** | **datetime** | The creation date of the task | [optional] 
**launched** | **datetime** | The date when the task was started. This is null when the task has not started. | [optional] 
**completed** | **datetime** | The date when the task completed. This is null when the task has not completed. | [optional] 
**parent_name** | **str** | Name of the parent task. This is null when the task has no parent. | [optional] 
**progress** | **str** | Current state of the task. This is null when no progress is reported. | [optional] 
**completion_status** | **str** | Completion status of the task (for example SUCCESS or ERROR). This is null when the task has not completed. | [optional] 
**messages** | **[]Dict[str, object]** | Messages of the task, usually warnings or errors. | [optional] 
**attributes** | **map[string]object** | Extra attributes of the task. | [optional] 
**returns** | [**[]LoadEntitlementTaskReturnsInner**](load-entitlement-task-returns-inner) | Return values from the task | [optional] 
\}

## Example

```python
from sailpoint.sources.models.load_entitlement_task import LoadEntitlementTask

load_entitlement_task = LoadEntitlementTask(
id='ef38f94347e94562b5bb8424a56397d8',
type='QUARTZ',
name='Cloud Group Aggregation',
description='Aggregate from the specified application',
launcher='John Doe',
created='2020-07-11T21:23:15Z',
launched='2020-07-11T21:23:15.200Z',
completed=datetime.datetime.strptime('2013-10-20 19:20:30.00', '%Y-%m-%d %H:%M:%S.%f'),
parent_name='',
progress='Initializing...',
completion_status='',
messages=[],
attributes={"appId":"c31386cb18bb403cbb6df4c86294ff82"},
returns=[{"displayLabel":"TASK_OUT_ACCOUNT_GROUP_AGGREGATION_APPLICATIONS","attributeName":"applications"},{"displayLabel":"TASK_OUT_ACCOUNT_GROUP_AGGREGATION_TOTAL","attributeName":"total"},{"displayLabel":"TASK_OUT_ACCOUNT_GROUP_AGGREGATION_CREATED","attributeName":"groupsCreated"},{"displayLabel":"TASK_OUT_ACCOUNT_GROUP_AGGREGATION_UPDATED","attributeName":"groupsUpdated"},{"displayLabel":"TASK_OUT_ACCOUNT_GROUP_AGGREGATION_DELETED","attributeName":"groupsDeleted"}]
)

```
[[Back to top]](#) 

