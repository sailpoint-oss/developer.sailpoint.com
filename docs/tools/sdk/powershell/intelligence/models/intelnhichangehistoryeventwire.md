# Intelnhichangehistoryeventwire

# Intelnhichangehistoryeventwire

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | Unique identifier of the audit event. | [required]
**Created** | **System.DateTime** | When the event happened. | [required]
**Action** | **String** | Event type, for example `MACHINE_IDENTITY_CREATED`, `MACHINE_IDENTITY_UPDATED`, or `INTEL_NHI_RESPONSE_ACTION_REQUESTED`. | [required]
**Name** | **String** | Readable name of the event. | [required]
**Operation** | **String** | Operation performed, for example `CREATE`, `UPDATE`, or `REQUEST`. | [required]
**Status** | **String** | Outcome of the operation, for example `PASSED` or `SUBMITTED`. | [required]
**Actor** | [**IntelnhichangehistoryeventwireActor**](intelnhichangehistoryeventwire-actor) |  | [required]
**Attributes** | [**IntelnhichangehistoryeventwireAttributes**](intelnhichangehistoryeventwire-attributes) |  | [required]

## Examples

- Prepare the resource
```powershell
$Intelnhichangehistoryeventwire = Initialize-Intelnhichangehistoryeventwire  -Id 647081bc-53e3-4150-9a29-69d223ed579e `
 -Created 2026-12-03T20:18:32.106Z `
 -Action INTEL_NHI_RESPONSE_ACTION_REQUESTED `
 -Name Request Response Action Submitted `
 -Operation REQUEST `
 -Status SUBMITTED `
 -Actor null `
 -Attributes null
```

- Convert the resource to JSON
```powershell
$Intelnhichangehistoryeventwire | ConvertTo-JSON
```


[[Back to top]](#) 

