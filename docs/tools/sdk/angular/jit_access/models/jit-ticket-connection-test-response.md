# JITTicketConnectionTestResponse

# JITTicketConnectionTestResponse

Import this model from the entry point of its package:

```typescript
import { JITTicketConnectionTestResponse } from '@sailpoint/angular-sdk/jit_access';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**success** | `boolean` | True when the connection to the configured ServiceNow instance succeeded. | [default to undefined]
**statusCode** | **(optional)** `number` | HTTP status returned by ServiceNow or by the OAuth token endpoint. Null when no HTTP response was received, such as a timeout or a missing credential reference.  | [default to undefined]
**errorMessage** | **(optional)** `string` | Failure detail. Null when success is true. | [default to undefined]

