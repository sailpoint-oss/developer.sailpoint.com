# EntitlementRecommendationRecord

# EntitlementRecommendationRecord

Import this model from the entry point of its package:

```typescript
import { EntitlementRecommendationRecord } from '@sailpoint/angular-sdk/suggested_entitlement_description';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**recordType** | **(optional)** `string` | The type of recommendation. \"SED\" indicates a suggested description recommendation; \"privilege\" indicates a privilege-level recommendation. | [default to undefined]
**id** | **(optional)** `string` | The unique identifier for this recommendation record. | [default to undefined]
**attribute** | **(optional)** `string` | The entitlement attribute name (e.g. \"groups\"). | [default to undefined]
**displayName** | **(optional)** `string` | The human-readable display name of the entitlement. | [default to undefined]
**name** | **(optional)** `string` | The internal name of the entitlement. | [default to undefined]
**sourceId** | **(optional)** `string` | The ID of the source that owns this entitlement. | [default to undefined]
**sourceName** | **(optional)** `string` | The display name of the source that owns this entitlement. | [default to undefined]
**status** | **(optional)** `string` | The current review status of the recommendation. | [default to undefined]
**type** | **(optional)** `string` | The entitlement type (e.g. \"group\"). | [default to undefined]
**value** | **(optional)** `string` | The entitlement value or identifier. | [default to undefined]
**description** | **(optional)** `string` | The current description of the entitlement, if one exists. | [default to undefined]
**suggestedDescription** | **(optional)** `string` | The AI-generated suggested description for the entitlement (SED records only). | [default to undefined]
**privilege** | **(optional)** `string` | The current privilege level assigned to the entitlement. | [default to undefined]
**suggestedPrivilege** | **(optional)** `string` | The AI-suggested privilege level for the entitlement (privilege records only). | [default to undefined]
**approved_by** | **(optional)** `string` | The ID of the identity who approved this recommendation. | [default to undefined]
**approved_type** | **(optional)** `string` | How the recommendation was approved (e.g. \"direct\"). | [default to undefined]
**approved_when** | **(optional)** `string` | The timestamp when the recommendation was approved. | [default to undefined]
**llm_batch_created_at** | **(optional)** `string` | The timestamp when the LLM batch that generated this recommendation was created. | [default to undefined]
**orgCount** | **(optional)** `number` | The number of organizations in which this entitlement was found to be privileged (privilege records only). It is null for SED records. | [default to undefined]
**recommendationScore** | **(optional)** `number` | The confidence score of the privilege recommendation, from 0 to 1 (privilege records only). It is null for SED records. | [default to undefined]
**isPrivilegeLevelEdited** | **(optional)** `boolean` | Indicates whether the privilege level was changed from the suggested value when the recommendation was approved. It is null when the recommendation has not been approved or for SED records. | [default to false]

