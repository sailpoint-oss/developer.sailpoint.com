# AttributeDTO

# AttributeDTO


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**key** | **str** | Technical name of the Attribute. This is unique and cannot be changed after creation. Allowed characters are letters, numbers, dashes (-), and underscores (_). Spaces are not supported. The value cannot start or end with a dash or underscore. | [optional] 
**name** | **str** | The display name of the key. Allowed characters are letters, numbers, whitespace, and the following special characters: . / | , ( ) & _ - | [optional] 
**multiselect** | **bool** | Indicates whether the attribute can have multiple values. | [optional] [default to False]
**is_adhoc** | **bool** | Indicates whether this Attribute supports ad-hoc (dynamically created) values, in addition to pre-defined static values. Ad-hoc values are created dynamically through an internal service-to-service flow rather than through the public create-value API. This field can be set when creating an Attribute; if omitted, it defaults to false. | [optional] [default to False]
**status** | **str** | The status of the Attribute. | [optional] 
**type** | **str** | The type of the Attribute. This can be either \"custom\" or \"governance\". | [optional] 
**object_types** | **[]str** | An array of object types this attributes values can be applied to. Possible values are \"general\" or \"entitlement\". Value \"general\" means this attribute can be used with all object types that are supported. The values \"role\" and \"accessProfile\" are also accepted when they are enabled for the tenant. Create accepts exactly one object type. | [optional] 
**description** | **str** | The description of the Attribute. Allowed characters are letters, numbers, whitespace, and the following special characters: . / | , ( ) & _ : - | [optional] 
**values** | [**[]AttributeValueDTO**](attribute-value-dto) |  | [optional] 
\}

## Example

```python
from sailpoint.access_model_metadata.models.attribute_dto import AttributeDTO

attribute_dto = AttributeDTO(
key='iscPrivacy',
name='Privacy',
multiselect=False,
is_adhoc=False,
status='active',
type='governance',
object_types=["entitlement"],
description='Specifies the level of privacy associated with an access item.',
values=[
                    sailpoint.access_model_metadata.models.attribute_value_dto.AttributeValueDTO(
                        value = 'public', 
                        name = 'Public', 
                        status = 'active', 
                        type = 'static', )
                    ]
)

```
[[Back to top]](#) 

