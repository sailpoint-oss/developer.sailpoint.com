# ImportFormDefinitionsV1202Response

# ImportFormDefinitionsV1202Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Errors** | [**[]ImportFormDefinitionsV1202ResponseErrorsInner**](import-form-definitions-v1202-response-errors-inner) |  | [optional] 
**ImportedObjects** | [**[]FormDefinitionSelfImportExportDto**](form-definition-self-import-export-dto) | References to the form definitions that were imported. | [optional] 
**Infos** | [**[]ImportFormDefinitionsV1202ResponseErrorsInner**](import-form-definitions-v1202-response-errors-inner) |  | [optional] 
**Warnings** | [**[]ImportFormDefinitionsV1202ResponseErrorsInner**](import-form-definitions-v1202-response-errors-inner) |  | [optional] 

## Examples

- Prepare the resource
```powershell
$ImportFormDefinitionsV1202Response = Initialize-ImportFormDefinitionsV1202Response  -Errors null `
 -ImportedObjects null `
 -Infos null `
 -Warnings null
```

- Convert the resource to JSON
```powershell
$ImportFormDefinitionsV1202Response | ConvertTo-JSON
```


[[Back to top]](#) 

