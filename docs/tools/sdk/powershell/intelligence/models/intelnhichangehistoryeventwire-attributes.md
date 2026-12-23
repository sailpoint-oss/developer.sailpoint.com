# IntelnhichangehistoryeventwireAttributes

# IntelnhichangehistoryeventwireAttributes

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**OwnerUpdateReason** | **String** | Why the owners changed. Set on owner changes only. | [required]
**SourceName** | **String** | On a response action, the security product that raised the alert, for example `CROWDSTRIKE`. On an AI agent's creation, aggregation, or deletion, the name of the agent's source.  | [required]
**ActionType** | **String** | Response action that was requested. Set on response actions only. | [required]
**Reason** | **String** | Reason given for the response action. Set on response actions only. | [required]
**ExternalAlertId** | **String** | Alert identifier in the security product that raised the alert. Set on response actions only. | [required]
**RequestId** | **String** | Identifier of the response action request. Use it with the response action status endpoint. Set on response actions only. | [required]

## Examples

- Prepare the resource
```powershell
$IntelnhichangehistoryeventwireAttributes = Initialize-IntelnhichangehistoryeventwireAttributes  -OwnerUpdateReason MANUAL_OWNER_UPDATE `
 -SourceName CROWDSTRIKE `
 -ActionType DEACTIVATE_AGENT `
 -Reason Confirmed compromise, deactivate the agent. `
 -ExternalAlertId CS-ALERT-12345 `
 -RequestId 8fce8b75-115d-48b7-bca6-e1f6f3d87d44
```

- Convert the resource to JSON
```powershell
$IntelnhichangehistoryeventwireAttributes | ConvertTo-JSON
```


[[Back to top]](#) 

