# CampaignTemplate

# CampaignTemplate

Campaign Template

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Id of the campaign template | [optional] 
**name** | **str** | This template's name. Has no bearing on generated campaigns' names. | [required]
**description** | **str** | This template's description. Has no bearing on generated campaigns' descriptions. | [required]
**created** | **datetime** | Creation date of Campaign Template | [required][readonly] 
**modified** | **datetime** | Modification date of Campaign Template | [required][readonly] 
**scheduled** | **bool** | Indicates if this campaign template has been scheduled. | [optional] [readonly] [default to False]
**owner_ref** | [**CampaignTemplateOwnerRef**](campaign-template-owner-ref) |  | [optional] 
**deadline_duration** | **str** | The time period during which the campaign should be completed, formatted as an ISO-8601 Duration. When this template generates a campaign, the campaign's deadline will be the current date plus this duration. For example, if generation occurred on 2020-01-01 and this field was \"P2W\" (two weeks), the resulting campaign's deadline would be 2020-01-15 (the current date plus 14 days). | [optional] 
**campaign** | [**Campaign2**](campaign2) |  | [required]
**migration_status** |  **Enum** [  'MIGRATION_FAILED',    'MIGRATED',    'TO_BE_MIGRATED' ] | Migration status of a legacy campaign template. Only returned for legacy templates that have not been migrated to the new certification service yet. Possible values are MIGRATION_FAILED, MIGRATED and TO_BE_MIGRATED. Read-only. | [optional] [readonly] 
\}

## Example

```python
from sailpoint.certification_campaigns.models.campaign_template import CampaignTemplate

campaign_template = CampaignTemplate(
id='2c9079b270a266a60170a277bb960008',
name='Manager Campaign Template',
description='Template for the annual manager campaign.',
created='2020-03-05T22:44:00.364Z',
modified='2020-03-05T22:52:09.969Z',
scheduled=False,
owner_ref=sailpoint.certification_campaigns.models.campaign_template_owner_ref.CampaignTemplate_ownerRef(
                    id = '2c918086676d3e0601677611dbde220f', 
                    type = 'IDENTITY', 
                    name = 'Mister Manager', 
                    email = 'mr.manager@example.com', ),
deadline_duration='P2W',
campaign=sailpoint.certification_campaigns.models.campaign.Campaign(),
migration_status='TO_BE_MIGRATED'
)

```
[[Back to top]](#) 

