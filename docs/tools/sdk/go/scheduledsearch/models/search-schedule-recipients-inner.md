# SearchScheduleRecipientsInner

# SearchScheduleRecipientsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | **string** | The type of object being referenced | 
**Id** | **string** | The ID of the referenced object | 
**Name** | Pointer to **NullableString** | The name of the identity. The API adds it to responses; it is ignored in requests. It is null when the API cannot find the identity, for example in the response to a create request. | [optional] [readonly] 

## Methods

### NewSearchScheduleRecipientsInner

`func NewSearchScheduleRecipientsInner(type_ string, id string, ) *SearchScheduleRecipientsInner`

NewSearchScheduleRecipientsInner instantiates a new SearchScheduleRecipientsInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSearchScheduleRecipientsInnerWithDefaults

`func NewSearchScheduleRecipientsInnerWithDefaults() *SearchScheduleRecipientsInner`

NewSearchScheduleRecipientsInnerWithDefaults instantiates a new SearchScheduleRecipientsInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *SearchScheduleRecipientsInner) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *SearchScheduleRecipientsInner) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *SearchScheduleRecipientsInner) SetType(v string)`

SetType sets Type field to given value.


### GetId

`func (o *SearchScheduleRecipientsInner) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *SearchScheduleRecipientsInner) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *SearchScheduleRecipientsInner) SetId(v string)`

SetId sets Id field to given value.


### GetName

`func (o *SearchScheduleRecipientsInner) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *SearchScheduleRecipientsInner) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *SearchScheduleRecipientsInner) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *SearchScheduleRecipientsInner) HasName() bool`

HasName returns a boolean if a field has been set.

### SetNameNil

`func (o *SearchScheduleRecipientsInner) SetNameNil(b bool)`

 SetNameNil sets the value for Name to be an explicit nil

### UnsetName
`func (o *SearchScheduleRecipientsInner) UnsetName()`

UnsetName ensures that no value is present for Name, not even an explicit nil

