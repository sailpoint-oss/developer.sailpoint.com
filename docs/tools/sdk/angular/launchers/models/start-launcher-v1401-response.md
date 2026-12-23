# StartLauncherV1401Response

# StartLauncherV1401Response

Import this model from the entry point of its package:

```typescript
import { StartLauncherV1401Response } from '@sailpoint/angular-sdk/launchers';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **(optional)** `string` | A message describing the error. Returned when the token is missing or not valid. | [default to undefined]
**detailCode** | **(optional)** `string` | Fine-grained error code that gives more detail about the error. | [default to undefined]
**trackingId** | **(optional)** `string` | Unique tracking id for the error. | [default to undefined]
**statusCode** | **(optional)** `number` | The HTTP status code of the response. | [default to undefined]
**messages** | **(optional)** `Array<ErrorMessageDto>` | Generic localized reason for the error. | [default to undefined]

