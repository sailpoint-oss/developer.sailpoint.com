# ImportFormDefinitionsV1202Response

# ImportFormDefinitionsV1202Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**errors** | [**[]ImportFormDefinitionsV1202ResponseErrorsInner**](import-form-definitions-v1202-response-errors-inner) |  | [optional] 
**imported_objects** | [**[]FormDefinitionSelfImportExportDto**](form-definition-self-import-export-dto) | References to the form definitions that were imported. | [optional] 
**infos** | [**[]ImportFormDefinitionsV1202ResponseErrorsInner**](import-form-definitions-v1202-response-errors-inner) |  | [optional] 
**warnings** | [**[]ImportFormDefinitionsV1202ResponseErrorsInner**](import-form-definitions-v1202-response-errors-inner) |  | [optional] 
\}

## Example

```python
from sailpoint.custom_forms.models.import_form_definitions_v1202_response import ImportFormDefinitionsV1202Response

import_form_definitions_v1202_response = ImportFormDefinitionsV1202Response(
errors=[
                    sailpoint.custom_forms.models.import_form_definitions_v1_202_response_errors_inner.importFormDefinitionsV1_202_response_errors_inner(
                        detail = {
                            'key' : None
                            }, 
                        key = '', 
                        text = '', )
                    ],
imported_objects=[
                    sailpoint.custom_forms.models.form_definition_self_import_export_dto.FormDefinitionSelfImportExportDto(
                        type = 'FORM_DEFINITION', 
                        id = '2c9180835d191a86015d28455b4b232a', 
                        name = 'Temporary User Level Permissions - Requester', )
                    ],
infos=[
                    sailpoint.custom_forms.models.import_form_definitions_v1_202_response_errors_inner.importFormDefinitionsV1_202_response_errors_inner(
                        detail = {
                            'key' : None
                            }, 
                        key = '', 
                        text = '', )
                    ],
warnings=[
                    sailpoint.custom_forms.models.import_form_definitions_v1_202_response_errors_inner.importFormDefinitionsV1_202_response_errors_inner(
                        detail = {
                            'key' : None
                            }, 
                        key = '', 
                        text = '', )
                    ]
)

```
[[Back to top]](#) 

