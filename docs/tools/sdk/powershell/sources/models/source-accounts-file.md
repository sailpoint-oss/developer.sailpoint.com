# SourceAccountsFile

# SourceAccountsFile

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | **String** | Name of the uploaded file. | [optional] 
**Key** | **String** | Storage key of the uploaded file. | [optional] 
**UploadTime** | **System.DateTime** | Date-time when the file was uploaded. | [optional] 
**Expiry** | **String** | Date-time when the stored file expires. This is null when the file does not expire. The value can have no seconds, for example `2026-08-22T00:00Z`. | [optional] 
**Expired** | **Boolean** | True if the stored file has expired. | [optional] [default to $false]
**Bucket** | **String** | Storage bucket of the file. This is null when the default bucket is used. | [optional] 

## Examples

- Prepare the resource
```powershell
$SourceAccountsFile = Initialize-SourceAccountsFile  -Name employees.csv `
 -Key acme/flatFiles/2c91808475bde8030175e1f6c74d680d-account-feed.csv `
 -UploadTime 2025-12-11T15:54:48.272551Z `
 -Expiry 2026-08-22T00:00Z `
 -Expired false `
 -Bucket null
```

- Convert the resource to JSON
```powershell
$SourceAccountsFile | ConvertTo-JSON
```


[[Back to top]](#) 

