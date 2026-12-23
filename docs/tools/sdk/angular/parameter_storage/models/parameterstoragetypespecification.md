# Parameterstoragetypespecification

# Parameterstoragetypespecification

Import this model from the entry point of its package:

```typescript
import { Parameterstoragetypespecification } from '@sailpoint/angular-sdk/parameter_storage';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | `string` | The ID of the parameter type. | [default to undefined]
**label** | `string` | The display name of the parameter type, in the language of the request. | [default to undefined]
**primaryField** | `string` | The name of the public field that identifies a parameter of this type. | [default to undefined]
**fields** | `Array<Parameterstoragefieldspecification>` | The fields that a parameter of this type stores. | [default to undefined]
**needsLicense** | **(optional)** `string` | The license that the tenant needs to use this parameter type. Not present when no license is needed. | [default to undefined]
**needsFeatureFlag** | **(optional)** `string` | The feature flag that must be on to use this parameter type. Not present when no feature flag is needed. | [default to undefined]
**managedByConsumer** | **(optional)** `string` | The consumer that manages parameters of this type. Not present when users manage the parameters. | [default to undefined]

