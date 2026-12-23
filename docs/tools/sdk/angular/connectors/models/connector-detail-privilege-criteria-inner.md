# ConnectorDetailPrivilegeCriteriaInner

# ConnectorDetailPrivilegeCriteriaInner

Import this model from the entry point of its package:

```typescript
import { ConnectorDetailPrivilegeCriteriaInner } from '@sailpoint/angular-sdk/connectors';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **(optional)** `string` | The kind of privilege criteria. | [default to undefined]
**targetAction** | **(optional)** `string` | The privilege level to assign when the criteria match. | [default to undefined]
**version** | **(optional)** `string` | The version of the criteria definition. | [default to undefined]
**children** | **(optional)** `Array<{ [key: string]: any; }>` | The criteria conditions. Each condition names a target type, a property, an operator and values. | [default to undefined]

