# ViolationPrediction

# ViolationPrediction

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ViolationContexts** | [**[]ViolationContext**](violation-context) | List of Violation Contexts | [optional] 
**PreventSetting** | **String** | The preventive setting that applies to the predicted violations. It tells the caller how to handle the access request, for example `ALLOW` or `ALLOW_WITH_JUSTIFICATION`. The value is `NONE` when no preventive setting applies, for example when no violation is predicted. | [optional] 

## Examples

- Prepare the resource
```powershell
$ViolationPrediction = Initialize-ViolationPrediction  -ViolationContexts null `
 -PreventSetting NONE
```

- Convert the resource to JSON
```powershell
$ViolationPrediction | ConvertTo-JSON
```


[[Back to top]](#) 

