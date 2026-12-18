# Parameterstoragefieldspecification

# Parameterstoragefieldspecification

The specification of one field of a parameter type.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | The name of the field in `publicFields` or `privateFields`. | [required]
**label** | **str** | The display name of the field, in the language of the request. | [required]
**type** |  **Enum** [  'string',    'string[]',    'int',    'enum' ] | The value type of the field. | [required]
**private** | **bool** | True when the field is stored in the encrypted `privateFields`, false when it is in `publicFields`. | [required]
**new_label** | **str** | The display label for entering a new value of a private field. Present only for private fields. | [optional] 
**update_label** | **str** | The display label for the action that updates a private field. Present only for private fields. | [optional] 
**updated_at_label** | **str** | The display label for the time a private field was last updated. Present only for private fields. | [optional] 
**options** | [**[]ParameterstoragefieldspecificationOptionsInner**](parameterstoragefieldspecification-options-inner) | The allowed values of an `enum` field. | [optional] 
**default** | **int** | The default value of the field, when it has one. | [optional] 
\}

## Example

```python
from sailpoint.parameter_storage.models.parameterstoragefieldspecification import Parameterstoragefieldspecification

parameterstoragefieldspecification = Parameterstoragefieldspecification(
name='password',
label='Password',
type='string',
private=True,
new_label='New Password',
update_label='Update Password',
updated_at_label='Password last updated',
options=[
                    sailpoint.parameter_storage.models.parameterstoragefieldspecification_options_inner.Parameterstoragefieldspecification_options_inner(
                        label = 'Header', 
                        value = 'HEADER', )
                    ],
default=389
)

```
[[Back to top]](#) 

