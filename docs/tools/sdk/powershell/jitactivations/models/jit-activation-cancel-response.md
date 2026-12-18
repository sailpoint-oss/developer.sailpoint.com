# JITActivationCancelResponse

# JITActivationCancelResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | Temporal workflow id. The service builds it as JitActivation-\{dashlessTenantId\}#\{connectionId\}.  | [required]
**ActivationId** | **String** | JIT-P 1.5 activation id. Omitted when the workflow has none. | [optional] 
**ConnectionId** | **String** | Connection id from the request. | [required]
**Status** |  **Enum** [  "CANCELLED" ] | Status after the cancel signal is accepted. | [required]
**StartTime** | **System.DateTime** | Workflow creation time (ISO-8601). Null when it cannot be read. | [optional] 

## Examples

- Prepare the resource
```powershell
$JITActivationCancelResponse = Initialize-JITActivationCancelResponse  -Id JitActivation-6d38a587302a41d1a3b1ffae2c25c960#757fb80390245861e51083a56e4c5bd3 `
 -ActivationId 8a9b0c1d-2e3f-4a5b-6c7d-8e9f0a1b2c3d `
 -ConnectionId 757fb803-9024-5861-e510-83a56e4c5bd3 `
 -Status CANCELLED `
 -StartTime 2025-10-11T21:23:15Z
```

- Convert the resource to JSON
```powershell
$JITActivationCancelResponse | ConvertTo-JSON
```


[[Back to top]](#) 

