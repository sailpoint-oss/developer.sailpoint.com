# CorrelationConfigAttributeAssignmentsInner

# CorrelationConfigAttributeAssignmentsInner

Import this model from the entry point of its package:

```typescript
import { CorrelationConfigAttributeAssignmentsInner } from '@sailpoint/angular-sdk/sources';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**property** | **(optional)** `string` | The property of the attribute assignment. | [default to undefined]
**value** | **(optional)** `string` | The value of the attribute assignment. | [default to undefined]
**operation** | **(optional)** `string` | The operation of the attribute assignment. | [default to undefined]
**complex** | **(optional)** `boolean` | Whether or not the it\'s a complex attribute assignment. | [default to false]
**ignoreCase** | **(optional)** `boolean` | Whether or not the attribute assignment should ignore case. | [default to false]
**matchMode** | **(optional)** `string` | The match mode of the attribute assignment. This is null when no match mode is set. | [default to undefined]
**filterString** | **(optional)** `string` | The filter string of the attribute assignment. This is null for a simple (not complex) assignment. | [default to undefined]
**sequence** | **(optional)** `number` | Position of the attribute assignment in the list, starting at 1. | [readonly] [default to undefined]

