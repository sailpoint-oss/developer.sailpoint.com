# ConnectorRuleValidationResponseDetailsInner

# ConnectorRuleValidationResponseDetailsInner

Import this model from the entry point of its package:

```typescript
import { ConnectorRuleValidationResponseDetailsInner } from '@sailpoint/angular-sdk/connector_rule_management';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**line** | `number` | The line number where the issue occurred | [default to undefined]
**column** | `number` | the column number where the issue occurred | [default to undefined]
**message** | `string` | a description of the issue in the code. Some uses of APIs that are not permitted in connector rules are reported as a single generic message at line 1, column 1. | [default to undefined]

