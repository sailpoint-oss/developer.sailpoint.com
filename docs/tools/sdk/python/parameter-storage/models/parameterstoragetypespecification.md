# Parameterstoragetypespecification

# Parameterstoragetypespecification

The specification of one parameter type. A parameter's `type` is the `id` of its specification.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | The ID of the parameter type. | [required]
**label** | **str** | The display name of the parameter type, in the language of the request. | [required]
**primary_field** | **str** | The name of the public field that identifies a parameter of this type. | [required]
**fields** | [**[]Parameterstoragefieldspecification**](parameterstoragefieldspecification) | The fields that a parameter of this type stores. | [required]
**needs_license** | **str** | The license that the tenant needs to use this parameter type. Not present when no license is needed. | [optional] 
**needs_feature_flag** | **str** | The feature flag that must be on to use this parameter type. Not present when no feature flag is needed. | [optional] 
**managed_by_consumer** | **str** | The consumer that manages parameters of this type. Not present when users manage the parameters. | [optional] 
\}

## Example

```python
from sailpoint.parameter_storage.models.parameterstoragetypespecification import Parameterstoragetypespecification

parameterstoragetypespecification = Parameterstoragetypespecification(
id='1.1',
label='Credential',
primary_field='username',
fields=[
                    sailpoint.parameter_storage.models.parameterstoragefieldspecification.Parameterstoragefieldspecification(
                        name = 'password', 
                        label = 'Password', 
                        type = 'string', 
                        private = True, 
                        new_label = 'New Password', 
                        update_label = 'Update Password', 
                        updated_at_label = 'Password last updated', 
                        options = [
                            sailpoint.parameter_storage.models.parameterstoragefieldspecification_options_inner.Parameterstoragefieldspecification_options_inner(
                                label = 'Header', 
                                value = 'HEADER', )
                            ], 
                        default = 389, )
                    ],
needs_license='idn:machine-identity-security',
needs_feature_flag='PRVLGPAM-2117_PARAMETER_STORAGE_ENABLE_MIS_EXTENSION',
managed_by_consumer='provisioner'
)

```
[[Back to top]](#) 

