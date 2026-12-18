# WorkflowValidationError

# WorkflowValidationError

Import this model from the entry point of its package:

```typescript
import { WorkflowValidationError } from '@sailpoint/angular-sdk/workflows';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **(optional)** `string` | Summary of the validation error. | [default to undefined]
**details** | **(optional)**  | More information about the error. The keys depend on the error; for errors in steps, each value describes the step and its error. | [default to undefined]
**step** | **(optional)** `string` | Name of the workflow step that has the error, if the error is about one step. | [default to undefined]

