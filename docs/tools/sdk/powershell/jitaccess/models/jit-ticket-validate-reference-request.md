# JITTicketValidateReferenceRequest

# JITTicketValidateReferenceRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**SpsParameterId** | **String** | Parameter Storage parameter id to check. Blank or omitted makes the result invalid. | [optional] 
**SpsReferenceId** | **String** | Existing Parameter Storage reference id. When set, the service rejects a reference already linked to a ticket config for this tenant. When both this and certificate are set, the service also reads the parameter from Parameter Storage.  | [optional] 
**Certificate** | **String** | Certificate used to read the Parameter Storage reference. Used together with spsReferenceId. | [optional] 

## Examples

- Prepare the resource
```powershell
$JITTicketValidateReferenceRequest = Initialize-JITTicketValidateReferenceRequest  -SpsParameterId param-1 `
 -SpsReferenceId 3f2a9c1e-7b44-4d11-9a0e-6c5d8e7f1234 `
 -Certificate pem-certificate
```

- Convert the resource to JSON
```powershell
$JITTicketValidateReferenceRequest | ConvertTo-JSON
```


[[Back to top]](#) 

