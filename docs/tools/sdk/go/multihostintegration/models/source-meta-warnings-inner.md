# SourceMetaWarningsInner

# SourceMetaWarningsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | Stable identifier of the warning. | [optional] 
**Type** | Pointer to **NullableString** | Type of the data that the warning is about. | [optional] 
**StatusCode** | Pointer to **int32** | HTTP-style status code of the problem. | [optional] 
**Message** | Pointer to **NullableString** | Message that explains the warning. | [optional] 

## Methods

### NewSourceMetaWarningsInner

`func NewSourceMetaWarningsInner() *SourceMetaWarningsInner`

NewSourceMetaWarningsInner instantiates a new SourceMetaWarningsInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSourceMetaWarningsInnerWithDefaults

`func NewSourceMetaWarningsInnerWithDefaults() *SourceMetaWarningsInner`

NewSourceMetaWarningsInnerWithDefaults instantiates a new SourceMetaWarningsInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *SourceMetaWarningsInner) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *SourceMetaWarningsInner) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *SourceMetaWarningsInner) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *SourceMetaWarningsInner) HasId() bool`

HasId returns a boolean if a field has been set.

### GetType

`func (o *SourceMetaWarningsInner) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *SourceMetaWarningsInner) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *SourceMetaWarningsInner) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *SourceMetaWarningsInner) HasType() bool`

HasType returns a boolean if a field has been set.

### SetTypeNil

`func (o *SourceMetaWarningsInner) SetTypeNil(b bool)`

 SetTypeNil sets the value for Type to be an explicit nil

### UnsetType
`func (o *SourceMetaWarningsInner) UnsetType()`

UnsetType ensures that no value is present for Type, not even an explicit nil
### GetStatusCode

`func (o *SourceMetaWarningsInner) GetStatusCode() int32`

GetStatusCode returns the StatusCode field if non-nil, zero value otherwise.

### GetStatusCodeOk

`func (o *SourceMetaWarningsInner) GetStatusCodeOk() (*int32, bool)`

GetStatusCodeOk returns a tuple with the StatusCode field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatusCode

`func (o *SourceMetaWarningsInner) SetStatusCode(v int32)`

SetStatusCode sets StatusCode field to given value.

### HasStatusCode

`func (o *SourceMetaWarningsInner) HasStatusCode() bool`

HasStatusCode returns a boolean if a field has been set.

### GetMessage

`func (o *SourceMetaWarningsInner) GetMessage() string`

GetMessage returns the Message field if non-nil, zero value otherwise.

### GetMessageOk

`func (o *SourceMetaWarningsInner) GetMessageOk() (*string, bool)`

GetMessageOk returns a tuple with the Message field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessage

`func (o *SourceMetaWarningsInner) SetMessage(v string)`

SetMessage sets Message field to given value.

### HasMessage

`func (o *SourceMetaWarningsInner) HasMessage() bool`

HasMessage returns a boolean if a field has been set.

### SetMessageNil

`func (o *SourceMetaWarningsInner) SetMessageNil(b bool)`

 SetMessageNil sets the value for Message to be an explicit nil

### UnsetMessage
`func (o *SourceMetaWarningsInner) UnsetMessage()`

UnsetMessage ensures that no value is present for Message, not even an explicit nil

