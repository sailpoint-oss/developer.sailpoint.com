# SourceResponseMeta

# SourceResponseMeta

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Warnings** | [**[]SourceResponseMetaWarningsInner**](source-response-meta-warnings-inner) | Warnings that tell that optional data was not available, for example that the workgroup name could not be read. | [optional] 
**SkippedFields** | **[]String** | Names of the fields that were skipped because of errors or warnings. | [optional] 
**AdditionalFields** | **[]String** | Names of the fields that are available with the full detail level but are left out of this (slim) response. | [optional] 

## Examples

- Prepare the resource
```powershell
$SourceResponseMeta = Initialize-SourceResponseMeta  -Warnings null `
 -SkippedFields ["managementWorkgroup"] `
 -AdditionalFields ["schemas","connectorAttributes"]
```

- Convert the resource to JSON
```powershell
$SourceResponseMeta | ConvertTo-JSON
```


[[Back to top]](#) 

