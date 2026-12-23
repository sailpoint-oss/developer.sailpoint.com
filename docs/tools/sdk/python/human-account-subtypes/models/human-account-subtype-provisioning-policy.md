# HumanAccountSubtypeProvisioningPolicy

# HumanAccountSubtypeProvisioningPolicy

CREATE provisioning policy of a human account subtype. It lists the attributes a new account of the subtype gets. Field-compatible with source provisioning-policy documents.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Unique identifier of the provisioning policy. Set by the service; not accepted on create. | [optional] [readonly] 
**subtype_id** | **str** | ID of the human account subtype that owns this policy. Set by the service; not accepted on create. | [optional] [readonly] 
**name** | **str** | Name of the provisioning policy. A blank name on create defaults to the subtype's display name. | [optional] 
**description** | **str** | Description of the provisioning policy. | [optional] 
**usage_type** |  **Enum** [  'CREATE' ] | Usage type of the policy. This API stores only `CREATE`. | [optional] [default to 'CREATE']
**fields** | [**[]FieldDetailsDto**](field-details-dto) | Fields in the provisioning policy. Field order is not semantically meaningful. | [optional] [default to []]
\}

## Example

```python
from sailpoint.human_account_subtypes.models.human_account_subtype_provisioning_policy import HumanAccountSubtypeProvisioningPolicy

human_account_subtype_provisioning_policy = HumanAccountSubtypeProvisioningPolicy(
id='54f626b4-c9d8-4f7e-b768-046c20583abb',
subtype_id='38453251-6be2-5f8f-df93-5ce19e295838',
name='Create Contractor Account',
description='Fields used when creating an account for this human account subtype',
usage_type='CREATE',
fields=[
                    sailpoint.human_account_subtypes.models.field_details_dto.Field Details Dto(
                        name = '', 
                        transform = {"type":"rule","attributes":{"name":"Create Unique LDAP Attribute"}}, 
                        attributes = {"template":"firstname.lastname.uniqueCounter","cloudMaxUniqueChecks":"50","cloudMaxSize":"20","cloudRequired":"true"}, 
                        is_required = False, 
                        type = 'string', 
                        is_multi_valued = False, )
                    ]
)

```
[[Back to top]](#) 

