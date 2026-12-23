# SpConfigObject

# SpConfigObject

Response model for object configuration.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**object_type** | **str** | Object type the configuration is for. | [optional] 
**reference_extractors** | **[]str** | List of JSON paths within an exported object of this type, representing references that must be resolved. | [optional] 
**signature_required** | **bool** | Indicates whether this type of object will be JWS signed and cannot be modified before import. | [optional] [default to False]
**internal_import_allowed** | **bool** | Indicates whether internal import is allowed for this object type. | [optional] [default to False]
**always_resolve_by_id** | **bool** | Indicates whether this object type must be always be resolved by ID. | [optional] [default to False]
**legacy_object** | **bool** | Indicates whether this is a legacy object. | [optional] [default to False]
**one_per_tenant** | **bool** | Indicates whether there is only one object of this type. | [optional] [default to False]
**exportable** | **bool** | Indicates whether the object can be exported or is just a reference object. | [optional] [default to False]
**rules** | [**SpConfigRules**](sp-config-rules) |  | [optional] 
\}

## Example

```python
from sailpoint.sp_config.models.sp_config_object import SpConfigObject

sp_config_object = SpConfigObject(
object_type='TRIGGER_SUBSCRIPTION',
reference_extractors=["$.owner"],
signature_required=False,
internal_import_allowed=False,
always_resolve_by_id=True,
legacy_object=False,
one_per_tenant=False,
exportable=True,
rules=sailpoint.sp_config.models.config_object_rules.Config Object Rules(
                    take_from_target_rules = [
                        sailpoint.sp_config.models.config_object_rule.Config Object Rule(
                            path = '$.enabled', 
                            value = null, 
                            modes = ["RESTORE","PROMOTE"], )
                        ], 
                    default_rules = [
                        sailpoint.sp_config.models.config_object_rule.Config Object Rule(
                            path = '$.enabled', 
                            modes = ["RESTORE","PROMOTE"], )
                        ], 
                    editable = True, )
)

```
[[Back to top]](#) 

