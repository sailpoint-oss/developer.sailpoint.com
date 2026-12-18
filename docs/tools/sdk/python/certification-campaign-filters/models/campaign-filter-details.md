# CampaignFilterDetails

# CampaignFilterDetails

Campaign Filter Details

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | The unique ID of the campaign filter | [required]
**name** | **str** | Campaign filter name. Required when you create or update a filter. Legacy filters that have not been migrated yet (see `migrationStatus`) can be returned without a name. | [optional] 
**description** | **str** | Campaign filter description. | [optional] 
**owner** | **str** | Owner of the filter. This field automatically populates at creation time with the current user. | [required]
**mode** |  **Enum** [  'INCLUSION',    'EXCLUSION' ] | Mode/type of filter, either the INCLUSION or EXCLUSION type. The INCLUSION type includes the data in generated campaigns  as per specified in the criteria, whereas the EXCLUSION type excludes the data in generated campaigns as per specified in criteria. Required when you create or update a filter. Legacy filters that have not been migrated yet (see `migrationStatus`) can be returned without a mode. | [optional] 
**migration_status** |  **Enum** [  'MIGRATION_FAILED',    'MIGRATED',    'TO_BE_MIGRATED' ] | Migration status of a legacy campaign filter. Only returned for legacy filters that have not been migrated to the new certification service yet. Possible values are MIGRATION_FAILED, MIGRATED and TO_BE_MIGRATED. Read-only. | [optional] [readonly] 
**criteria_list** | [**[]CampaignFilterDetailsCriteriaListInner**](campaign-filter-details-criteria-list-inner) | List of criteria. | [optional] 
**is_system_filter** | **bool** | If true, the filter is created by the system. If false, the filter is created by a user. | [required][default to False]
\}

## Example

```python
from sailpoint.certification_campaign_filters.models.campaign_filter_details import CampaignFilterDetails

campaign_filter_details = CampaignFilterDetails(
id='5ec18cef39020d6fd7a60ad3970aba61',
name='Identity Attribute Campaign Filter',
description='Campaign filter to certify data based on an identity attribute's specified property.',
owner='SailPoint Support',
mode='INCLUSION',
migration_status='TO_BE_MIGRATED',
criteria_list=[{"type":"IDENTITY_ATTRIBUTE","property":"displayName","value":"support","operation":"CONTAINS","negateResult":false,"shortCircuit":false,"recordChildMatches":false,"id":null,"suppressMatchedItems":false,"children":null}],
is_system_filter=False
)

```
[[Back to top]](#) 

