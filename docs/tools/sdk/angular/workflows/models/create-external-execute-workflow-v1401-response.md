# CreateExternalExecuteWorkflowV1401Response

# CreateExternalExecuteWorkflowV1401Response

Import this model from the entry point of its package:

```typescript
import { CreateExternalExecuteWorkflowV1401Response } from '@sailpoint/angular-sdk/workflows';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **(optional)** `any` | A message describing the error | [default to undefined]
**detailCode** | **(optional)** `string` | Fine-grained error code providing more detail of the error. | [default to undefined]
**trackingId** | **(optional)** `string` | Unique tracking id for the error. | [default to undefined]
**messages** | **(optional)** `Array<ErrorMessageDto>` | Generic localized reason for error | [default to undefined]
**causes** | **(optional)** `Array<ErrorMessageDto>` | Plain-text descriptive reasons to provide additional detail to the text provided in the messages field | [default to undefined]

