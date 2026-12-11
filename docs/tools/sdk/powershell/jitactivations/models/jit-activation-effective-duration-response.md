# JITActivationEffectiveDurationResponse

# JITActivationEffectiveDurationResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**MaxActivationPeriodMins** | **Int32** | Maximum activation duration in minutes allowed for the connection. | [required]
**MaxActivationPeriodExtensionMins** | **Int32** | Maximum extension duration in minutes allowed for the connection. | [required]
**DefaultMaxActivationPeriodMins** | **Int32** | Default activation duration in minutes for the connection. This value does not exceed `maxActivationPeriodMins`.  | [required]
**DefaultMaxActivationPeriodExtensionMins** | **Int32** | Default extension duration in minutes for the connection. This value does not exceed `maxActivationPeriodExtensionMins`.  | [required]

## Examples

- Prepare the resource
```powershell
$JITActivationEffectiveDurationResponse = Initialize-JITActivationEffectiveDurationResponse  -MaxActivationPeriodMins 1440 `
 -MaxActivationPeriodExtensionMins 720 `
 -DefaultMaxActivationPeriodMins 480 `
 -DefaultMaxActivationPeriodExtensionMins 240
```

- Convert the resource to JSON
```powershell
$JITActivationEffectiveDurationResponse | ConvertTo-JSON
```


[[Back to top]](#) 

