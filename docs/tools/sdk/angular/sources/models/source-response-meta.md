# SourceResponseMeta

# SourceResponseMeta

Import this model from the entry point of its package:

```typescript
import { SourceResponseMeta } from '@sailpoint/angular-sdk/sources';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**warnings** | **(optional)** `Array<SourceResponseMetaWarningsInner>` | Warnings that tell that optional data was not available, for example that the workgroup name could not be read. | [default to undefined]
**skippedFields** | **(optional)** `Array<string>` | Names of the fields that were skipped because of errors or warnings. | [default to undefined]
**additionalFields** | **(optional)** `Array<string>` | Names of the fields that are available with the full detail level but are left out of this (slim) response. | [default to undefined]

