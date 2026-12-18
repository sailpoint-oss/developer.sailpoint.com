# CampaignFilterDetails

# CampaignFilterDetails

Import this model from the entry point of its package:

```typescript
import { CampaignFilterDetails } from '@sailpoint/angular-sdk/certification_campaign_filters';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | `string` | The unique ID of the campaign filter | [default to undefined]
**name** | **(optional)** `string` | Campaign filter name. Required when you create or update a filter. Legacy filters that have not been migrated yet (see `migrationStatus`) can be returned without a name. | [default to undefined]
**description** | **(optional)** `string` | Campaign filter description. | [default to undefined]
**owner** | `string` | Owner of the filter. This field automatically populates at creation time with the current user. | [default to undefined]
**mode** | **(optional)** `string` | Mode/type of filter, either the INCLUSION or EXCLUSION type. The INCLUSION type includes the data in generated campaigns  as per specified in the criteria, whereas the EXCLUSION type excludes the data in generated campaigns as per specified in criteria. Required when you create or update a filter. Legacy filters that have not been migrated yet (see `migrationStatus`) can be returned without a mode. | [default to undefined]
**migrationStatus** | **(optional)** `string` | Migration status of a legacy campaign filter. Only returned for legacy filters that have not been migrated to the new certification service yet. Possible values are MIGRATION_FAILED, MIGRATED and TO_BE_MIGRATED. Read-only. | [readonly] [default to undefined]
**criteriaList** | **(optional)** `Array<CampaignFilterDetailsCriteriaListInner>` | List of criteria. | [default to undefined]
**isSystemFilter** | `boolean` | If true, the filter is created by the system. If false, the filter is created by a user. | [default to false]

