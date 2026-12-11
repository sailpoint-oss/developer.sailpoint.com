# MachineIdentityDtoOwners

# MachineIdentityDtoOwners

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**PrimaryIdentity** | Pointer to [**NullableMachineIdentityDtoOwnersPrimaryIdentity**](machine-identity-dto-owners-primary-identity) |  | [optional] 
**SecondaryIdentities** | Pointer to [**[]BaseReferenceDto**](base-reference-dto) | Defines the identities which are selected as secondary owners | [optional] 

## Methods

### NewMachineIdentityDtoOwners

`func NewMachineIdentityDtoOwners() *MachineIdentityDtoOwners`

NewMachineIdentityDtoOwners instantiates a new MachineIdentityDtoOwners object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewMachineIdentityDtoOwnersWithDefaults

`func NewMachineIdentityDtoOwnersWithDefaults() *MachineIdentityDtoOwners`

NewMachineIdentityDtoOwnersWithDefaults instantiates a new MachineIdentityDtoOwners object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetPrimaryIdentity

`func (o *MachineIdentityDtoOwners) GetPrimaryIdentity() MachineIdentityDtoOwnersPrimaryIdentity`

GetPrimaryIdentity returns the PrimaryIdentity field if non-nil, zero value otherwise.

### GetPrimaryIdentityOk

`func (o *MachineIdentityDtoOwners) GetPrimaryIdentityOk() (*MachineIdentityDtoOwnersPrimaryIdentity, bool)`

GetPrimaryIdentityOk returns a tuple with the PrimaryIdentity field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPrimaryIdentity

`func (o *MachineIdentityDtoOwners) SetPrimaryIdentity(v MachineIdentityDtoOwnersPrimaryIdentity)`

SetPrimaryIdentity sets PrimaryIdentity field to given value.

### HasPrimaryIdentity

`func (o *MachineIdentityDtoOwners) HasPrimaryIdentity() bool`

HasPrimaryIdentity returns a boolean if a field has been set.

### SetPrimaryIdentityNil

`func (o *MachineIdentityDtoOwners) SetPrimaryIdentityNil(b bool)`

 SetPrimaryIdentityNil sets the value for PrimaryIdentity to be an explicit nil

### UnsetPrimaryIdentity
`func (o *MachineIdentityDtoOwners) UnsetPrimaryIdentity()`

UnsetPrimaryIdentity ensures that no value is present for PrimaryIdentity, not even an explicit nil
### GetSecondaryIdentities

`func (o *MachineIdentityDtoOwners) GetSecondaryIdentities() []BaseReferenceDto`

GetSecondaryIdentities returns the SecondaryIdentities field if non-nil, zero value otherwise.

### GetSecondaryIdentitiesOk

`func (o *MachineIdentityDtoOwners) GetSecondaryIdentitiesOk() (*[]BaseReferenceDto, bool)`

GetSecondaryIdentitiesOk returns a tuple with the SecondaryIdentities field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSecondaryIdentities

`func (o *MachineIdentityDtoOwners) SetSecondaryIdentities(v []BaseReferenceDto)`

SetSecondaryIdentities sets SecondaryIdentities field to given value.

### HasSecondaryIdentities

`func (o *MachineIdentityDtoOwners) HasSecondaryIdentities() bool`

HasSecondaryIdentities returns a boolean if a field has been set.

### SetSecondaryIdentitiesNil

`func (o *MachineIdentityDtoOwners) SetSecondaryIdentitiesNil(b bool)`

 SetSecondaryIdentitiesNil sets the value for SecondaryIdentities to be an explicit nil

### UnsetSecondaryIdentities
`func (o *MachineIdentityDtoOwners) UnsetSecondaryIdentities()`

UnsetSecondaryIdentities ensures that no value is present for SecondaryIdentities, not even an explicit nil

