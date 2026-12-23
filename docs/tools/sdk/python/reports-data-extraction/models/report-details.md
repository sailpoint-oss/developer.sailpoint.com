# ReportDetails

# ReportDetails

Details about report to be processed.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**report_type** |  **Enum** [  'ACCOUNTS',    'IDENTITIES_DETAILS',    'IDENTITIES',    'IDENTITY_PROFILE_IDENTITY_ERROR',    'IDENTITIES_WITHOUT_MANAGERS',    'ORPHAN_IDENTITIES',    'OVERPERMISSIONED_IDENTITIES_REPORT',    'SEARCH_EXPORT',    'UNCORRELATED_ACCOUNTS',    'UNCORRELATED_ACCOUNTS_REPORT',    'WORK_ITEMS',    'Accounts Report',    'Identities Details Report',    'Identities Report',    'Identity Profile Identity Error Report',    'Search Export',    'Work Items Report',    'identities-without-managers',    'orphan-identities-report',    'overpermissioned-identities',    'uncorrelated-accounts',    'uncorrelated-accounts-report' ] | Use this property to define what report should be processed in the RDE service. The enum includes every ReportType constant and the task definition name that constant maps to. RDE accepts either form. API Shield rejects any value that is not listed here. | [required]
**arguments** | [**ReportDetailsArguments**](report-details-arguments) |  | [optional] 
\}

## Example

```python
from sailpoint.reports_data_extraction.models.report_details import ReportDetails

report_details = ReportDetails(
report_type='ACCOUNTS',
arguments={"application":"2c9180897e7742b2017e781782f705b9","sourceName":"Active Directory"}
)

```
[[Back to top]](#) 

