# JITTicketConfigCreateRequest

# JITTicketConfigCreateRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | **String** | Display name of the ticket integration. | [required]
**AuthenticationType** |  **Enum** [  "BASIC",    "OAUTH" ] | ServiceNow authentication type. | [required]
**IntegrationType** |  **Enum** [  "SERVICE_NOW_TICKET_LOOKUP" ] | Integration kind. | [required]
**TicketType** | **String** | ServiceNow ticket type key. The tenant keeps one config per ticket type. | [required]
**ConnectionType** |  **Enum** [  "SAAS",    "ON_PREM" ] | Where the ServiceNow connection runs. | [required]
**ServiceNowUrl** | **String** | Absolute http or https ServiceNow instance URL, including a host. | [required]
**SpsParameterId** | **String** | Parameter Storage parameter id that holds the ServiceNow credentials. | [required]
**SpsParameterType** | **String** | Parameter Storage parameter type. Stored on create and preserved by later patches. | [optional] 
**Enabled** | **Boolean** | Integration toggle. Explicit false disables remote ticket lookup. Omit the field to leave the integration active. The service stores true when the field is omitted.  | [optional] [default to $true]

## Examples

- Prepare the resource
```powershell
$JITTicketConfigCreateRequest = Initialize-JITTicketConfigCreateRequest  -Name ServiceNow `
 -AuthenticationType OAUTH `
 -IntegrationType SERVICE_NOW_TICKET_LOOKUP `
 -TicketType incident `
 -ConnectionType SAAS `
 -ServiceNowUrl https://acme.service-now.com `
 -SpsParameterId param-1 `
 -SpsParameterType BASIC `
 -Enabled true
```

- Convert the resource to JSON
```powershell
$JITTicketConfigCreateRequest | ConvertTo-JSON
```


[[Back to top]](#) 

