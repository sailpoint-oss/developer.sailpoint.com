# IdentityExceptionReportReference

# IdentityExceptionReportReference

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**TaskResultId** | **String** | Task result ID. | [optional] [default to ""]
**ReportName** | **String** | Report name. | [optional] [default to ""]

## Examples

- Prepare the resource
```powershell
$IdentityExceptionReportReference = Initialize-IdentityExceptionReportReference  -TaskResultId 2b838de9db9babcfe646d4f274ad4238 `
 -ReportName My annual report
```

- Convert the resource to JSON
```powershell
$IdentityExceptionReportReference | ConvertTo-JSON
```


[[Back to top]](#) 

