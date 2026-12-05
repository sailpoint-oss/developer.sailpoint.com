# JitActivationExtendRequest

# JitActivationExtendRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ConnectionId** | **String** | Entitlement connection identifier for the activation to extend. | [required]
**ActivationPeriodExtensionMins** | **Int32** | Number of minutes to extend the activation period. | [required]
**RequestOrigin** | **String** | Origin of the request. | [optional] [default to "api"]
**MetaData** | [**JitActivationCallerMetadata**](jit-activation-caller-metadata) |  | [optional] 

## Examples

- Prepare the resource
```powershell
$JitActivationExtendRequest = Initialize-JitActivationExtendRequest  -ConnectionId 8c190e6787aa4ed9a90bd9d5344523fb `
 -ActivationPeriodExtensionMins 120 `
 -RequestOrigin slack `
 -MetaData null
```

- Convert the resource to JSON
```powershell
$JitActivationExtendRequest | ConvertTo-JSON
```


[[Back to top]](#) 

