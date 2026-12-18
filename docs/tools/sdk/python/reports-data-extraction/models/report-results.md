# ReportResults

# ReportResults

Details about report result or current state. For an unknown task result ID, the API returns this object with every property null (and duration and rows 0).

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**report_type** |  **Enum** [  'ACCOUNTS',    'IDENTITIES_DETAILS',    'IDENTITIES',    'IDENTITY_PROFILE_IDENTITY_ERROR',    'IDENTITIES_WITHOUT_MANAGERS',    'ORPHAN_IDENTITIES',    'OVERPERMISSIONED_IDENTITIES_REPORT',    'SEARCH_EXPORT',    'UNCORRELATED_ACCOUNTS',    'UNCORRELATED_ACCOUNTS_REPORT',    'WORK_ITEMS' ] | Use this property to define what report should be processed in the RDE service. | [optional] 
**task_def_name** | **str** | Name of the task definition which is started to process requesting report. Usually the same as report name | [optional] 
**id** | **str** | Unique task definition identifier. | [optional] 
**created** | **datetime** | Report processing start date | [optional] 
**status** |  **Enum** [  'SUCCESS',    'FAILURE',    'WARNING',    'TERMINATED' ] | Report current state or result status. | [optional] 
**duration** | **int** | Report processing time in ms. | [optional] 
**rows** | **int** | Report size in rows. | [optional] 
**available_formats** | **[]str** | Output report file formats. This are formats for calling get endpoint as a query parameter 'fileFormat'.  In case report won't have this argument there will be ['CSV', 'PDF'] as default. | [optional] 
\}

## Example

```python
from sailpoint.reports_data_extraction.models.report_results import ReportResults

report_results = ReportResults(
report_type='IDENTITIES_DETAILS',
task_def_name='Identities Details Report',
id='a248c16fe22222b2bd49615481311111',
created=datetime.datetime.strptime('2013-10-20 19:20:30.00', '%Y-%m-%d %H:%M:%S.%f'),
status='SUCCESS',
duration=342,
rows=37,
available_formats=["CSV"]
)

```
[[Back to top]](#) 

