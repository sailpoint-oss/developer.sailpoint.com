# MachineIdentityDtoOwners

# MachineIdentityDtoOwners

The owner configuration associated to the machine identity

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**primary_identity** | [**MachineIdentityDtoOwnersPrimaryIdentity**](machine-identity-dto-owners-primary-identity) |  | [optional] 
**secondary_identities** | [**[]BaseReferenceDto**](base-reference-dto) | Defines the identities which are selected as secondary owners | [optional] 
\}

## Example

```python
from sailpoint.machine_identities.models.machine_identity_dto_owners import MachineIdentityDtoOwners

machine_identity_dto_owners = MachineIdentityDtoOwners(
primary_identity=sailpoint.machine_identities.models.machine_identity_dto_owners_primary_identity.MachineIdentityDto_owners_primaryIdentity(
                    type = 'IDENTITY', 
                    id = '2c91808568c529c60168cca6f90c1313', 
                    name = 'William Wilson', ),
secondary_identities=[
                    sailpoint.machine_identities.models.base_reference_dto.Base Reference Dto(
                        type = 'IDENTITY', 
                        id = '2c91808568c529c60168cca6f90c1313', 
                        name = 'William Wilson', )
                    ]
)

```
[[Back to top]](#) 

