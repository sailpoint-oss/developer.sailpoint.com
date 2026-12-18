# TaskResultReference

# TaskResultReference

Reference to the task result of the delete job.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'TASK_RESULT' ] | DTO type. Always TASK_RESULT. | [optional] 
**id** | **str** | ID of the task result. | [optional] 
**name** | **str** | Name of the task result. | [optional] 
\}

## Example

```python
from sailpoint.identity_profiles.models.task_result_reference import TaskResultReference

task_result_reference = TaskResultReference(
type='TASK_RESULT',
id='ff8081814d977c21014da056804a0af3',
name='Identity Profile Deletion c8f030f2-b1a6-4e33-99e8-6935bc18735d'
)

```
[[Back to top]](#) 

