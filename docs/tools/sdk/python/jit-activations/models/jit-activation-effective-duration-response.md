# JITActivationEffectiveDurationResponse

# JITActivationEffectiveDurationResponse

Effective activation and extension duration limits for a JIT entitlement connection. Durations are in minutes and are between 30 and 2880. 

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**max_activation_period_mins** | **int** | Maximum activation duration in minutes allowed for the connection. | [required]
**max_activation_period_extension_mins** | **int** | Maximum extension duration in minutes allowed for the connection. | [required]
**default_max_activation_period_mins** | **int** | Default activation duration in minutes for the connection. This value does not exceed `maxActivationPeriodMins`.  | [required]
**default_max_activation_period_extension_mins** | **int** | Default extension duration in minutes for the connection. This value does not exceed `maxActivationPeriodExtensionMins`.  | [required]
\}

## Example

```python
from sailpoint.jit_activations.models.jit_activation_effective_duration_response import JITActivationEffectiveDurationResponse

jit_activation_effective_duration_response = JITActivationEffectiveDurationResponse(
max_activation_period_mins=1440,
max_activation_period_extension_mins=720,
default_max_activation_period_mins=480,
default_max_activation_period_extension_mins=240
)

```
[[Back to top]](#) 

