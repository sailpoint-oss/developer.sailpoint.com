# WorkflowLibraryFormFields

# WorkflowLibraryFormFields

Import this model from the entry point of its package:

```typescript
import { WorkflowLibraryFormFields } from '@sailpoint/angular-sdk/workflows';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**description** | **(optional)** `string` | Description of the form field | [default to undefined]
**helpText** | **(optional)** `string` | Describes the form field in the UI | [default to undefined]
**label** | **(optional)** `string` | A human readable name for this form field in the UI | [default to undefined]
**name** | **(optional)** `string` | The name of the input attribute | [default to undefined]
**required** | **(optional)** `boolean` | Denotes if this field is a required attribute | [default to false]
**type** | **(optional)** `string` | The type of the form field. The list of types is defined by the workflow library data and grows over time. Known values include `text`, `textarea`, `boolean`, `email`, `url`, `number`, `json`, `checkbox`, `jsonpath`, `select`, `multiType`, `duration`, `toggle`, `formPicker`, `identityPicker`, `governanceGroupPicker`, `string`, `object`, `array`, `secret`, `keyValuePairs`, `sensitiveKeyValuePairs`, `emailPicker`, `advancedToggle`, `variableCreator`, `variableUpdater`, `htmlEditor`, `conditionBuilder`, `resultSelector`, `date`, `pagInstancePicker` and `pagCommandPicker`. | [default to undefined]
**placeholder** | **(optional)** `string` | Placeholder text that the UI shows in the empty form field. | [default to undefined]
**_default** | **(optional)** `any` | Default value of the form field. Its type depends on the form field type. | [default to undefined]
**valueOnly** | **(optional)** `boolean` | Whether the field only accepts a literal value (and not a JSONPath expression). | [default to false]
**checkboxLabel** | **(optional)** `string` | Label that the UI shows next to a `checkbox` form field. | [default to undefined]
**options** | **(optional)** `Array<{ [key: string]: any; }>` | The choices of a `select` or `multiType` form field. Each choice has a `label` and a `value` (or a `name` and `subfields` for `multiType`). | [default to undefined]
**config** | **(optional)**  | Extra UI configuration of the form field, such as the subfields of an `advancedToggle` field. | [default to undefined]
**dynamicConfig** | **(optional)**  | Configuration that the UI uses to load the choices of the form field from an API, such as the service, method and path of the request. | [default to undefined]

