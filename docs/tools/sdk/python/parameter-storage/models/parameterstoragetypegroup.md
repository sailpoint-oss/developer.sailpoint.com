# Parameterstoragetypegroup

# Parameterstoragetypegroup

A group of parameter types, for example the authentication types.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | The ID of the group. The IDs of the parameter types in the group start with it. | [required]
**label** | **str** | The display name of the group, in the language of the request. | [required]
**parameters** | [**[]Parameterstoragetypespecification**](parameterstoragetypespecification) | The parameter types in the group. | [required]
\}

## Example

```python
from sailpoint.parameter_storage.models.parameterstoragetypegroup import Parameterstoragetypegroup

parameterstoragetypegroup = Parameterstoragetypegroup(
id='1.',
label='Authentication',
parameters=[
                    sailpoint.parameter_storage.models.parameterstoragetypespecification.Parameterstoragetypespecification(
                        id = '1.1', 
                        label = 'Credential', 
                        primary_field = 'username', 
                        fields = [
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
                        needs_license = 'idn:machine-identity-security', 
                        needs_feature_flag = 'PRVLGPAM-2117_PARAMETER_STORAGE_ENABLE_MIS_EXTENSION', 
                        managed_by_consumer = 'provisioner', )
                    ]
)

```
[[Back to top]](#) 

