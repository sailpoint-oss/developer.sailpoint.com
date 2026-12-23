# LookupStep

# LookupStep

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ReassignedToId** | Pointer to **string** | The ID of the Identity who work is reassigned to | [optional] 
**ReassignedToName** | Pointer to **string** | The name of the Identity who work is reassigned to. Empty when the name is not known. | [optional] 
**ReassignedFromId** | Pointer to **string** | The ID of the Identity who work is reassigned from | [optional] 
**ReassignedFromName** | Pointer to **string** | The name of the Identity who work is reassigned from. Empty when the name is not known. | [optional] 
**ReassignmentType** | Pointer to **ReassignmentTypeEnum** |  | [optional] 

## Methods

### NewLookupStep

`func NewLookupStep() *LookupStep`

NewLookupStep instantiates a new LookupStep object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewLookupStepWithDefaults

`func NewLookupStepWithDefaults() *LookupStep`

NewLookupStepWithDefaults instantiates a new LookupStep object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetReassignedToId

`func (o *LookupStep) GetReassignedToId() string`

GetReassignedToId returns the ReassignedToId field if non-nil, zero value otherwise.

### GetReassignedToIdOk

`func (o *LookupStep) GetReassignedToIdOk() (*string, bool)`

GetReassignedToIdOk returns a tuple with the ReassignedToId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReassignedToId

`func (o *LookupStep) SetReassignedToId(v string)`

SetReassignedToId sets ReassignedToId field to given value.

### HasReassignedToId

`func (o *LookupStep) HasReassignedToId() bool`

HasReassignedToId returns a boolean if a field has been set.

### GetReassignedToName

`func (o *LookupStep) GetReassignedToName() string`

GetReassignedToName returns the ReassignedToName field if non-nil, zero value otherwise.

### GetReassignedToNameOk

`func (o *LookupStep) GetReassignedToNameOk() (*string, bool)`

GetReassignedToNameOk returns a tuple with the ReassignedToName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReassignedToName

`func (o *LookupStep) SetReassignedToName(v string)`

SetReassignedToName sets ReassignedToName field to given value.

### HasReassignedToName

`func (o *LookupStep) HasReassignedToName() bool`

HasReassignedToName returns a boolean if a field has been set.

### GetReassignedFromId

`func (o *LookupStep) GetReassignedFromId() string`

GetReassignedFromId returns the ReassignedFromId field if non-nil, zero value otherwise.

### GetReassignedFromIdOk

`func (o *LookupStep) GetReassignedFromIdOk() (*string, bool)`

GetReassignedFromIdOk returns a tuple with the ReassignedFromId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReassignedFromId

`func (o *LookupStep) SetReassignedFromId(v string)`

SetReassignedFromId sets ReassignedFromId field to given value.

### HasReassignedFromId

`func (o *LookupStep) HasReassignedFromId() bool`

HasReassignedFromId returns a boolean if a field has been set.

### GetReassignedFromName

`func (o *LookupStep) GetReassignedFromName() string`

GetReassignedFromName returns the ReassignedFromName field if non-nil, zero value otherwise.

### GetReassignedFromNameOk

`func (o *LookupStep) GetReassignedFromNameOk() (*string, bool)`

GetReassignedFromNameOk returns a tuple with the ReassignedFromName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReassignedFromName

`func (o *LookupStep) SetReassignedFromName(v string)`

SetReassignedFromName sets ReassignedFromName field to given value.

### HasReassignedFromName

`func (o *LookupStep) HasReassignedFromName() bool`

HasReassignedFromName returns a boolean if a field has been set.

### GetReassignmentType

`func (o *LookupStep) GetReassignmentType() ReassignmentTypeEnum`

GetReassignmentType returns the ReassignmentType field if non-nil, zero value otherwise.

### GetReassignmentTypeOk

`func (o *LookupStep) GetReassignmentTypeOk() (*ReassignmentTypeEnum, bool)`

GetReassignmentTypeOk returns a tuple with the ReassignmentType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReassignmentType

`func (o *LookupStep) SetReassignmentType(v ReassignmentTypeEnum)`

SetReassignmentType sets ReassignmentType field to given value.

### HasReassignmentType

`func (o *LookupStep) HasReassignmentType() bool`

HasReassignmentType returns a boolean if a field has been set.


