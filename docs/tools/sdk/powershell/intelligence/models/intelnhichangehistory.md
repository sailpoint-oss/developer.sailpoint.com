# Intelnhichangehistory

# Intelnhichangehistory

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Items** | [**[]Intelnhichangehistoryeventwire**](intelnhichangehistoryeventwire) | First page of audit events, up to 10. | [optional] 
**TotalCount** | **Int32** | Total number of audit events. Omitted when `items` is empty. | [optional] 
**Next** | **String** | URL for the next page of audit events. Omitted when everything fits on this page. | [optional] 
**Message** | **String** | Set when audit events could not be loaded. `items`, `totalCount`, and `next` are omitted. | [optional] 
**Reason** | **Intelenrichmentfailurereason** |  | [optional] 

## Examples

- Prepare the resource
```powershell
$Intelnhichangehistory = Initialize-Intelnhichangehistory  -Items null `
 -TotalCount 25 `
 -Next https://tenant.example.api.cloud.sailpoint.com/intelligence/v1/identities/2c91808874ff91550175097daaec161e/change-history?limit=10&offset=10&count=true `
 -Message Data temporarily unavailable. Please try again later. `
 -Reason null
```

- Convert the resource to JSON
```powershell
$Intelnhichangehistory | ConvertTo-JSON
```


[[Back to top]](#) 

