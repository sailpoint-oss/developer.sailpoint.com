# Intelnhichangehistoryeventwire

# Intelnhichangehistoryeventwire

Import this model from the entry point of its package:

```typescript
import { Intelnhichangehistoryeventwire } from '@sailpoint/angular-sdk/intelligence';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | `string` | Unique identifier of the audit event. | [default to undefined]
**created** | `string` | When the event happened. | [default to undefined]
**action** | `string` | Event type, for example `MACHINE_IDENTITY_CREATED`, `MACHINE_IDENTITY_UPDATED`, or `INTEL_NHI_RESPONSE_ACTION_REQUESTED`. | [default to undefined]
**name** | `string` | Readable name of the event. | [default to undefined]
**operation** | `string` | Operation performed, for example `CREATE`, `UPDATE`, or `REQUEST`. | [default to undefined]
**status** | `string` | Outcome of the operation, for example `PASSED` or `SUBMITTED`. | [default to undefined]
**actor** | `IntelnhichangehistoryeventwireActor` |  | [default to undefined]
**attributes** | `IntelnhichangehistoryeventwireAttributes` |  | [default to undefined]

