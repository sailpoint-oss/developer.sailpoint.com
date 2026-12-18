# JITActivationConfigResponse

# JITActivationConfigResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | Unique identifier of this JIT activation configuration instance (persisted config id).  | [required]
**EntitlementIds** | **[]String** | Entitlement IDs governed by JIT activation policy. May be a single-element array when only one entitlement is in scope.  | [optional] 
**MaxActivationPeriodMins** | **Int32** | Maximum allowed JIT activation duration for a single grant, in minutes; null if unset. | [optional] 
**MaxActivationPeriodExtensionMins** | **Int32** | Maximum allowed extension of an active JIT activation, in minutes; null if unset. | [optional] 
**DefaultMaxActivationPeriodMins** | **Int32** | Default activation duration offered when a user requests JIT access, in minutes; null if unset. | [optional] 
**DefaultMaxActivationPeriodExtensionMins** | **Int32** | Default extension duration offered for an active JIT activation, in minutes; null if unset. | [optional] 
**NotificationRecipients** | **[]String** | Recipients notified for JIT activation events. A value can be a recipient role, such as `ADMIN`, or an email address (for example a shared mailbox).  | [optional] 
**NotificationTemplate** | **String** | Name or key of the email template used for JIT activation notifications; null if unset. | [optional] 
**ApplyToFutureAssignments** | **Boolean** | Whether the policy applies to future entitlement assignments. | [required]

## Examples

- Prepare the resource
```powershell
$JITActivationConfigResponse = Initialize-JITActivationConfigResponse  -Id 6d38a587-302a-41d1-a3b1-ffae2c25c960 `
 -EntitlementIds ["ae735f40-4de9-4163-801d-4a1444e59d35","38439bbc-264b-447b-acac-a182a466b0e9"] `
 -MaxActivationPeriodMins 120 `
 -MaxActivationPeriodExtensionMins 30 `
 -DefaultMaxActivationPeriodMins 60 `
 -DefaultMaxActivationPeriodExtensionMins 15 `
 -NotificationRecipients ["ADMIN"] `
 -NotificationTemplate jit-activation-default `
 -ApplyToFutureAssignments true
```

- Convert the resource to JSON
```powershell
$JITActivationConfigResponse | ConvertTo-JSON
```


[[Back to top]](#) 

