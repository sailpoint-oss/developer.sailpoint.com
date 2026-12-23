# ConnectorRuleValidationResponse

# ConnectorRuleValidationResponse

Import this model from the entry point of its package:

```typescript
import { ConnectorRuleValidationResponse } from '@sailpoint/angular-sdk/connector_rule_management';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**state** | `string` | `OK` when the code has no issues, `ERROR` when `details` lists issues to fix. | [default to undefined]
**details** | `Array<ConnectorRuleValidationResponseDetailsInner>` |  | [default to undefined]

