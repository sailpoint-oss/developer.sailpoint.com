# ListCompleteWorkflowLibraryV1200ResponseInner

# ListCompleteWorkflowLibraryV1200ResponseInner

Import this model from the entry point of its package:

```typescript
import { ListCompleteWorkflowLibraryV1200ResponseInner } from '@sailpoint/angular-sdk/workflows';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **(optional)** `string` | Operator ID. | [default to undefined]
**name** | **(optional)** `string` | Operator friendly name | [default to undefined]
**type** | **(optional)** `string` | Operator type | [default to undefined]
**description** | **(optional)** `string` | Description of the operator | [default to undefined]
**formFields** | **(optional)** `Array<WorkflowLibraryFormFields>` | One or more inputs that the operator accepts | [default to undefined]
**exampleOutput** | **(optional)** `WorkflowLibraryActionExampleOutput` |  | [default to undefined]
**deprecated** | **(optional)** `boolean` |  | [default to undefined]
**deprecatedBy** | **(optional)** `string` |  | [default to undefined]
**versionNumber** | **(optional)** `number` | Version number | [default to undefined]
**isSimulationEnabled** | **(optional)** `boolean` |  | [default to undefined]
**isDynamicSchema** | **(optional)** `boolean` | Determines whether the dynamic output schema is returned in place of the action\'s output schema. The dynamic schema lists non-static properties, like properties of a workflow form where each form has different fields. These will be provided dynamically based on available form fields. | [default to undefined]
**outputSchema** | **(optional)** `object` | Example output schema | [default to undefined]
**inputExample** | **(optional)** `object` | Example trigger payload if applicable | [default to undefined]
**inputSchema** | **(optional)**  | JSON schema of the trigger payload, if the trigger defines one. | [default to undefined]
**outputExample** | **(optional)**  | Example of the output that an `INTERNAL` trigger expects from the workflow, if applicable. | [default to undefined]
**outputTranslationRules** | **(optional)**  | For `INTERNAL` triggers, maps each output field of the trigger to the action and the path in the action\'s output that it is taken from. | [default to undefined]
**requiredActions** | **(optional)** `Array<WorkflowLibraryTriggerRequiredActionsInner>` | For `INTERNAL` triggers, the actions that the workflow must contain. | [default to undefined]
**filterMode** | **(optional)** `Array<string>` | Modes that the trigger uses, however no filterMode means the trigger is not filtered | [default to undefined]

