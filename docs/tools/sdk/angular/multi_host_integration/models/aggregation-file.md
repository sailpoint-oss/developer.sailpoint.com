# AggregationFile

# AggregationFile

Import this model from the entry point of its package:

```typescript
import { AggregationFile } from '@sailpoint/angular-sdk/multi_host_integration';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **(optional)** `string` | Name of the uploaded file. | [default to undefined]
**key** | **(optional)** `string` | Storage key of the uploaded file. | [default to undefined]
**uploadTime** | **(optional)** `string` | Date-time when the file was uploaded. | [default to undefined]
**expiry** | **(optional)** `string` | Date-time when the stored file expires. This is null when the file does not expire. The value can have no seconds, for example `2026-08-22T00:00Z`. | [default to undefined]
**expired** | **(optional)** `boolean` | True if the stored file has expired. | [default to false]
**bucket** | **(optional)** `string` | Storage bucket of the file. This is null when the default bucket is used. | [default to undefined]

