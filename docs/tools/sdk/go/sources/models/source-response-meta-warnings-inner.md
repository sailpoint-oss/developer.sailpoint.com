# SourceResponseMetaWarningsInner

# SourceResponseMetaWarningsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | Stable identifier of the warning. | [optional] 
**Type** | Pointer to **NullableString** | Type of the data that the warning is about. | [optional] 
**StatusCode** | Pointer to **int32** | HTTP-style status code of the problem. | [optional] 
**Message** | Pointer to **NullableString** | Message that explains the warning. | [optional] 

## Methods

### NewSourceResponseMetaWarningsInner

`func NewSourceResponseMetaWarningsInner() *SourceResponseMetaWarningsInner`

NewSourceResponseMetaWarningsInner instantiates a new SourceResponseMetaWarningsInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSourceResponseMetaWarningsInnerWithDefaults

`func NewSourceResponseMetaWarningsInnerWithDefaults() *SourceResponseMetaWarningsInner`

NewSourceResponseMetaWarningsInnerWithDefaults instantiates a new SourceResponseMetaWarningsInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *SourceResponseMetaWarningsInner) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *SourceResponseMetaWarningsInner) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *SourceResponseMetaWarningsInner) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *SourceResponseMetaWarningsInner) HasId() bool`

HasId returns a boolean if a field has been set.

### GetType

`func (o *SourceResponseMetaWarningsInner) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *SourceResponseMetaWarningsInner) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *SourceResponseMetaWarningsInner) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *SourceResponseMetaWarningsInner) HasType() bool`

HasType returns a boolean if a field has been set.

### SetTypeNil

`func (o *SourceResponseMetaWarningsInner) SetTypeNil(b bool)`

 SetTypeNil sets the value for Type to be an explicit nil

### UnsetType
`func (o *SourceResponseMetaWarningsInner) UnsetType()`

UnsetType ensures that no value is present for Type, not even an explicit nil
### GetStatusCode

`func (o *SourceResponseMetaWarningsInner) GetStatusCode() int32`

GetStatusCode returns the StatusCode field if non-nil, zero value otherwise.

### GetStatusCodeOk

`func (o *SourceResponseMetaWarningsInner) GetStatusCodeOk() (*int32, bool)`

GetStatusCodeOk returns a tuple with the StatusCode field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatusCode

`func (o *SourceResponseMetaWarningsInner) SetStatusCode(v int32)`

SetStatusCode sets StatusCode field to given value.

### HasStatusCode

`func (o *SourceResponseMetaWarningsInner) HasStatusCode() bool`

HasStatusCode returns a boolean if a field has been set.

### GetMessage

`func (o *SourceResponseMetaWarningsInner) GetMessage() string`

GetMessage returns the Message field if non-nil, zero value otherwise.

### GetMessageOk

`func (o *SourceResponseMetaWarningsInner) GetMessageOk() (*string, bool)`

GetMessageOk returns a tuple with the Message field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessage

`func (o *SourceResponseMetaWarningsInner) SetMessage(v string)`

SetMessage sets Message field to given value.

### HasMessage

`func (o *SourceResponseMetaWarningsInner) HasMessage() bool`

HasMessage returns a boolean if a field has been set.

### SetMessageNil

`func (o *SourceResponseMetaWarningsInner) SetMessageNil(b bool)`

 SetMessageNil sets the value for Message to be an explicit nil

### UnsetMessage
`func (o *SourceResponseMetaWarningsInner) UnsetMessage()`

UnsetMessage ensures that no value is present for Message, not even an explicit nil

