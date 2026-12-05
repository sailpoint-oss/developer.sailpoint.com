# JITTicketConfig

# JITTicketConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | Ticket configuration id. | [required]
**Type** | **String** | Record type stored on the ticket config. New rows use TICKET. | [required]
**AuthenticationType** | **String** | ServiceNow authentication type. Create and update accept BASIC or OAUTH. | [optional] 
**Name** | **String** | Display name of the ticket integration. | [optional] 
**IntegrationType** | **String** | Integration kind. Create and update accept SERVICE_NOW_TICKET_LOOKUP. | [optional] 
**TicketType** | **String** | ServiceNow ticket type key, such as incident. One row per ticket type is kept for the tenant. | [optional] 
**ConnectionType** | **String** | Where the ServiceNow connection runs. Create and update accept SAAS or ON_PREM. | [optional] 
**ServiceNowUrl** | **String** | Absolute http or https ServiceNow instance URL, including a host. | [optional] 
**SpsParameterId** | **String** | Parameter Storage parameter id that holds the ServiceNow credentials. | [optional] 
**SpsParameterType** | **String** | Parameter Storage parameter type supplied at create. Patch cannot change this field. | [optional] 
**SpsReferenceId** | **String** | Parameter Storage reference id created for this ticket config. Not accepted on create. | [optional] 
**Enabled** | **Boolean** | Integration toggle. Explicit false disables remote ticket lookup. True leaves the integration active. A stored row with no value is returned as true.  | [optional] [default to $true]
**CreatedAt** | **System.DateTime** | Time the row was created (ISO-8601). | [optional] 
**UpdatedAt** | **System.DateTime** | Time the row was last updated (ISO-8601). | [optional] 

## Examples

- Prepare the resource
```powershell
$JITTicketConfig = Initialize-JITTicketConfig  -Id 6d38a587-302a-41d1-a3b1-ffae2c25c960 `
 -Type TICKET `
 -AuthenticationType OAUTH `
 -Name ServiceNow `
 -IntegrationType SERVICE_NOW_TICKET_LOOKUP `
 -TicketType incident `
 -ConnectionType SAAS `
 -ServiceNowUrl https://acme.service-now.com `
 -SpsParameterId param-1 `
 -SpsParameterType BASIC `
 -SpsReferenceId 3f2a9c1e-7b44-4d11-9a0e-6c5d8e7f1234 `
 -Enabled true `
 -CreatedAt 2026-01-15T18:30Z `
 -UpdatedAt 2026-01-15T18:30Z
```

- Convert the resource to JSON
```powershell
$JITTicketConfig | ConvertTo-JSON
```


[[Back to top]](#) 

