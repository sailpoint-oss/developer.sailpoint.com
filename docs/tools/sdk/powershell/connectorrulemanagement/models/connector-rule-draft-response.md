# ConnectorRuleDraftResponse

# ConnectorRuleDraftResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Rule** | [**ConnectorRuleResponse**](connector-rule-response) |  | [required]
**Draft** | [**ConnectorRuleDraftMetadata**](connector-rule-draft-metadata) |  | [required]

## Examples

- Prepare the resource
```powershell
$ConnectorRuleDraftResponse = Initialize-ConnectorRuleDraftResponse  -Rule null `
 -Draft null
```

- Convert the resource to JSON
```powershell
$ConnectorRuleDraftResponse | ConvertTo-JSON
```


[[Back to top]](#) 

