# ReportResultReference

# ReportResultReference


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'REPORT_RESULT' ] | SOD policy violation report result DTO type. | [optional] 
**id** | **str** | SOD policy violation report result ID. | [optional] 
**name** | **str** | Human-readable name of the SOD policy violation report result. | [optional] 
**status** |  **Enum** [  'SUCCESS',    'WARNING',    'ERROR',    'TERMINATED',    'TEMP_ERROR',    'PENDING',    'NOT_GENERATED' ] | Status of the report. NOT_GENERATED means that the report has not been run yet for this campaign. | [optional] 
\}

## Example

```python
from sailpoint.certification_campaigns.models.report_result_reference import ReportResultReference

report_result_reference = ReportResultReference(
type='REPORT_RESULT',
id='2c9180835d191a86015d28455b4b232a',
name='SOD Policy 1 Violation',
status='PENDING'
)

```
[[Back to top]](#) 

