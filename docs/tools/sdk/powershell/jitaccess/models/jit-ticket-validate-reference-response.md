# JITTicketValidateReferenceResponse

# JITTicketValidateReferenceResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Valid** | **Boolean** | True when the parameter or reference can be used. | [required]
**Message** | **String** | Reason the reference was rejected. Null when valid is true. | [optional] 

## Examples

- Prepare the resource
```powershell
$JITTicketValidateReferenceResponse = Initialize-JITTicketValidateReferenceResponse  -Valid true `
 -Message SPS reference is already linked to a ticket config for this tenant.
```

- Convert the resource to JSON
```powershell
$JITTicketValidateReferenceResponse | ConvertTo-JSON
```


[[Back to top]](#) 

