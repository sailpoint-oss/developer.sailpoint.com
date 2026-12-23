# ExpressionMetadata

# ExpressionMetadata

Import this model from the entry point of its package:

```typescript
import { ExpressionMetadata } from '@sailpoint/angular-sdk/data_segmentation';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**sourceId** | **(optional)** `string` | The ID of the source whose account attribute the expression uses. | [default to undefined]
**schemaId** | **(optional)** `string` | The ID of the account schema whose attribute the expression uses. | [default to undefined]
**schemaName** | **(optional)** `string` | The name of the account schema whose attribute the expression uses. | [default to undefined]
**extraExpression** | **(optional)** `Expression` | An additional expression that is evaluated together with this expression. | [default to undefined]
**isAMM** | **(optional)** `boolean` | Indicates whether the expression uses an access model metadata attribute. | [default to false]

