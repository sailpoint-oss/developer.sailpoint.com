# ReportDetails

# ReportDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ReportType** |  **Enum** [  "ACCOUNTS",    "IDENTITIES_DETAILS",    "IDENTITIES",    "IDENTITY_PROFILE_IDENTITY_ERROR",    "IDENTITIES_WITHOUT_MANAGERS",    "ORPHAN_IDENTITIES",    "OVERPERMISSIONED_IDENTITIES_REPORT",    "SEARCH_EXPORT",    "UNCORRELATED_ACCOUNTS",    "UNCORRELATED_ACCOUNTS_REPORT",    "WORK_ITEMS",    "Accounts Report",    "Identities Details Report",    "Identities Report",    "Identity Profile Identity Error Report",    "Search Export",    "Work Items Report",    "identities-without-managers",    "orphan-identities-report",    "overpermissioned-identities",    "uncorrelated-accounts",    "uncorrelated-accounts-report" ] | Use this property to define what report should be processed in the RDE service. The enum includes every ReportType constant and the task definition name that constant maps to. RDE accepts either form. API Shield rejects any value that is not listed here. | [required]
**Arguments** | [**ReportDetailsArguments**](report-details-arguments) |  | [optional] 

## Examples

- Prepare the resource
```powershell
$ReportDetails = Initialize-ReportDetails  -ReportType ACCOUNTS `
 -Arguments null
```

- Convert the resource to JSON
```powershell
$ReportDetails | ConvertTo-JSON
```


[[Back to top]](#) 

