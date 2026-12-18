# HumanAccountSubtypeProvisioningPolicy

# HumanAccountSubtypeProvisioningPolicy

Import this model from the entry point of its package:

```typescript
import { HumanAccountSubtypeProvisioningPolicy } from '@sailpoint/angular-sdk/human_account_subtypes';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **(optional)** `string` | Unique identifier of the provisioning policy. Set by the service; not accepted on create. | [readonly] [default to undefined]
**subtypeId** | **(optional)** `string` | ID of the human account subtype that owns this policy. Set by the service; not accepted on create. | [readonly] [default to undefined]
**name** | **(optional)** `string` | Name of the provisioning policy. A blank name on create defaults to the subtype\'s display name. | [default to undefined]
**description** | **(optional)** `string` | Description of the provisioning policy. | [default to undefined]
**usageType** | **(optional)** `string` | Usage type of the policy. This API stores only `CREATE`. | [default to UsageTypeEnum_Create]
**fields** | **(optional)** `Array<FieldDetailsDto>` | Fields in the provisioning policy. Field order is not semantically meaningful. | [default to undefined]

