# LauncherError

# LauncherError

Import this model from the entry point of its package:

```typescript
import { LauncherError } from '@sailpoint/angular-sdk/launchers';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**detailCode** | **(optional)** `string` | Fine-grained error code that gives more detail about the error. | [default to undefined]
**trackingId** | **(optional)** `string` | Unique tracking id for the error. | [default to undefined]
**statusCode** | **(optional)** `number` | The HTTP status code of the response. | [default to undefined]
**messages** | **(optional)** `Array<ErrorMessageDto>` | Generic localized reason for the error. | [default to undefined]

