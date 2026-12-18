# AccessRequestConfig2SodConfig

# AccessRequestConfig2SodConfig

Import this model from the entry point of its package:

```typescript
import { AccessRequestConfig2SodConfig } from '@sailpoint/angular-sdk/access_requests';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**blockRequestOnISCViolations** | **(optional)** `boolean` | If this is true, access requests that cause an Identity Security Cloud SoD policy violation are blocked. | [default to false]
**blockRequestOnARMViolations** | **(optional)** `boolean` | If this is true, access requests that cause an Access Risk Management (ARM) SoD violation are blocked. | [default to false]
**blockRequestOnSAPGRCViolations** | **(optional)** `boolean` | If this is true, access requests that cause an SAP GRC SoD violation are blocked. | [default to false]

