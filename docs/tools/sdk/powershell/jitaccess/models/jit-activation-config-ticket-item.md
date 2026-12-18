# JITActivationConfigTicketItem

# JITActivationConfigTicketItem

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** |  **Enum** [  "ticket" ] | Config kind. This entry is the ticket configuration. | [required]
**Config** | [**[]JITTicketConfig**](jit-ticket-config) |  | [required]

## Examples

- Prepare the resource
```powershell
$JITActivationConfigTicketItem = Initialize-JITActivationConfigTicketItem  -Type ticket `
 -Config null
```

- Convert the resource to JSON
```powershell
$JITActivationConfigTicketItem | ConvertTo-JSON
```


[[Back to top]](#) 

