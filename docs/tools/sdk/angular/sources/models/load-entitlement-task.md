# LoadEntitlementTask

# LoadEntitlementTask

Import this model from the entry point of its package:

```typescript
import { LoadEntitlementTask } from '@sailpoint/angular-sdk/sources';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **(optional)** `string` | System-generated unique ID of the task this taskStatus represents | [default to undefined]
**type** | **(optional)** `string` | Type of task this task represents | [default to undefined]
**name** | **(optional)** `string` | The name of the task | [default to undefined]
**description** | **(optional)** `string` | The description of the task | [default to undefined]
**launcher** | **(optional)** `string` | The user who initiated the task | [default to undefined]
**created** | **(optional)** `string` | The creation date of the task | [default to undefined]
**launched** | **(optional)** `string` | The date when the task was started. This is null when the task has not started. | [default to undefined]
**completed** | **(optional)** `string` | The date when the task completed. This is null when the task has not completed. | [default to undefined]
**parentName** | **(optional)** `string` | Name of the parent task. This is null when the task has no parent. | [default to undefined]
**progress** | **(optional)** `string` | Current state of the task. This is null when no progress is reported. | [default to undefined]
**completionStatus** | **(optional)** `string` | Completion status of the task (for example SUCCESS or ERROR). This is null when the task has not completed. | [default to undefined]
**messages** | **(optional)** `Array<{ [key: string]: any; }>` | Messages of the task, usually warnings or errors. | [default to undefined]
**attributes** | **(optional)**  | Extra attributes of the task. | [default to undefined]
**returns** | **(optional)** `Array<LoadEntitlementTaskReturnsInner>` | Return values from the task | [default to undefined]

