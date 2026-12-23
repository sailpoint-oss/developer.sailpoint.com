# ConnectorRuleValidationResponseDetailsInner

# ConnectorRuleValidationResponseDetailsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Line** | **Int32** | The line number where the issue occurred | [required]
**Column** | **Int32** | the column number where the issue occurred | [required]
**Message** | **String** | a description of the issue in the code. Some uses of APIs that are not permitted in connector rules are reported as a single generic message at line 1, column 1. | [required]

## Examples

- Prepare the resource
```powershell
$ConnectorRuleValidationResponseDetailsInner = Initialize-ConnectorRuleValidationResponseDetailsInner  -Line 2 `
 -Column 5 `
 -Message Remove reference to .decrypt(
```

- Convert the resource to JSON
```powershell
$ConnectorRuleValidationResponseDetailsInner | ConvertTo-JSON
```


[[Back to top]](#) 

