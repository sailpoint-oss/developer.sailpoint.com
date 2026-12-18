# CreateWorkflowV1400Response

# CreateWorkflowV1400Response

Import this model from the entry point of its package:

```typescript
import { CreateWorkflowV1400Response } from '@sailpoint/angular-sdk/workflows';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**detailCode** | **(optional)** `string` | Fine-grained error code providing more detail of the error. | [default to undefined]
**trackingId** | **(optional)** `string` | Unique tracking id for the error. | [default to undefined]
**messages** | **(optional)** `Array<ErrorMessageDto>` | Generic localized reason for error | [default to undefined]
**causes** | **(optional)** `Array<ErrorMessageDto>` | Plain-text descriptive reasons to provide additional detail to the text provided in the messages field | [default to undefined]
**message** | **(optional)** `string` | Summary of the validation error. | [default to undefined]
**details** | **(optional)**  | More information about the error. The keys depend on the error; for errors in steps, each value describes the step and its error. | [default to undefined]
**step** | **(optional)** `string` | Name of the workflow step that has the error, if the error is about one step. | [default to undefined]

