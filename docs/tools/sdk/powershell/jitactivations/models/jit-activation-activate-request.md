# JitActivationActivateRequest

# JitActivationActivateRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ConnectionId** | **String** | Entitlement connection identifier for the activation. | [required]
**ActivationPeriodMins** | **Int32** | Requested activation duration in minutes. | [required]
**RequestOrigin** | **String** | Origin of the request. | [optional] [default to "api"]
**MetaData** | [**JitActivationCallerMetadata**](jit-activation-caller-metadata) |  | [optional] 

## Examples

- Prepare the resource
```powershell
$JitActivationActivateRequest = Initialize-JitActivationActivateRequest  -ConnectionId 8c190e6787aa4ed9a90bd9d5344523fb `
 -ActivationPeriodMins 120 `
 -RequestOrigin slack `
 -MetaData null
```

- Convert the resource to JSON
```powershell
$JitActivationActivateRequest | ConvertTo-JSON
```


[[Back to top]](#) 

