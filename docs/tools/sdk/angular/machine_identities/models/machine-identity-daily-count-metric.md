# MachineIdentityDailyCountMetric

# MachineIdentityDailyCountMetric

Import this model from the entry point of its package:

```typescript
import { MachineIdentityDailyCountMetric } from '@sailpoint/angular-sdk/machine_identities';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**entityType** | **(optional)** `string` | Entity type the counts apply to. `credential_secret` metrics come from Entro and are returned only when Entro credential counts are enabled for the tenant. | [default to undefined]
**subType** | **(optional)** `string` | Subtype the counts apply to. `UNKNOWN` is used for entities that have no subtype. | [default to undefined]
**totalCount** | **(optional)** `number` | Number of entities of this type and subtype that existed on the day. | [default to undefined]
**createdCount** | **(optional)** `number` | Number of entities of this type and subtype created on the day. Null when the source does not report creations, for example for `credential_secret`. | [default to undefined]
**createdCount30d** | **(optional)** `number` | Number of entities of this type and subtype created in the 30 days ending on the day. Null when the source does not report creations, for example for `credential_secret`. | [default to undefined]

