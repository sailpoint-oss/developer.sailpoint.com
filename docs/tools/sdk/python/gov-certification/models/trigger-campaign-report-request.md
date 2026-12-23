# TriggerCampaignReportRequest

# TriggerCampaignReportRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **CampaignReportType** |  | [required]
**format** | **CampaignReportFormat** |  | [required]
**name** | **str** | The name of the report, at most 400 characters. The name is converted into a single file name component: any character other than an ASCII letter, a digit, a space or one of `.`, `_`, `-`, `(` and `)` becomes `_`. Leading characters that are not letters or digits are removed, and a name with no letter or digit left is rejected. The final name will include a timestamp and the appropriate extension based on the format value. | [required]
\}

## Example

```python
from sailpoint.gov_certification.models.trigger_campaign_report_request import TriggerCampaignReportRequest

trigger_campaign_report_request = TriggerCampaignReportRequest(
type='REMEDIATION',
format='PDF',
name='My Campaign Report'
)

```
[[Back to top]](#) 

