# ReportDetails

# ReportDetails

Import this model from the entry point of its package:

```typescript
import { ReportDetails } from '@sailpoint/angular-sdk/reports_data_extraction';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**reportType** | `string` | Use this property to define what report should be processed in the RDE service. The enum includes every ReportType constant and the task definition name that constant maps to. RDE accepts either form. API Shield rejects any value that is not listed here. | [default to undefined]
**arguments** | **(optional)** `ReportDetailsArguments` |  | [default to undefined]

