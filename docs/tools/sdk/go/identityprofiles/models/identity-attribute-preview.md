# IdentityAttributePreview

# IdentityAttributePreview

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | Pointer to **string** | Name of the attribute that is being previewed. | [optional] 
**Value** | Pointer to [**NullableIdentityAttributePreviewValue**](identity-attribute-preview-value) |  | [optional] 
**PreviousValue** | Pointer to [**NullableIdentityAttributePreviewPreviousValue**](identity-attribute-preview-previous-value) |  | [optional] 
**ErrorMessages** | Pointer to [**[]ErrorMessageDto**](error-message-dto) | A list of errors that may have been encountered. Null when there were no errors. | [optional] 

## Methods

### NewIdentityAttributePreview

`func NewIdentityAttributePreview() *IdentityAttributePreview`

NewIdentityAttributePreview instantiates a new IdentityAttributePreview object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewIdentityAttributePreviewWithDefaults

`func NewIdentityAttributePreviewWithDefaults() *IdentityAttributePreview`

NewIdentityAttributePreviewWithDefaults instantiates a new IdentityAttributePreview object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetName

`func (o *IdentityAttributePreview) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *IdentityAttributePreview) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *IdentityAttributePreview) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *IdentityAttributePreview) HasName() bool`

HasName returns a boolean if a field has been set.

### GetValue

`func (o *IdentityAttributePreview) GetValue() IdentityAttributePreviewValue`

GetValue returns the Value field if non-nil, zero value otherwise.

### GetValueOk

`func (o *IdentityAttributePreview) GetValueOk() (*IdentityAttributePreviewValue, bool)`

GetValueOk returns a tuple with the Value field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetValue

`func (o *IdentityAttributePreview) SetValue(v IdentityAttributePreviewValue)`

SetValue sets Value field to given value.

### HasValue

`func (o *IdentityAttributePreview) HasValue() bool`

HasValue returns a boolean if a field has been set.

### SetValueNil

`func (o *IdentityAttributePreview) SetValueNil(b bool)`

 SetValueNil sets the value for Value to be an explicit nil

### UnsetValue
`func (o *IdentityAttributePreview) UnsetValue()`

UnsetValue ensures that no value is present for Value, not even an explicit nil
### GetPreviousValue

`func (o *IdentityAttributePreview) GetPreviousValue() IdentityAttributePreviewPreviousValue`

GetPreviousValue returns the PreviousValue field if non-nil, zero value otherwise.

### GetPreviousValueOk

`func (o *IdentityAttributePreview) GetPreviousValueOk() (*IdentityAttributePreviewPreviousValue, bool)`

GetPreviousValueOk returns a tuple with the PreviousValue field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPreviousValue

`func (o *IdentityAttributePreview) SetPreviousValue(v IdentityAttributePreviewPreviousValue)`

SetPreviousValue sets PreviousValue field to given value.

### HasPreviousValue

`func (o *IdentityAttributePreview) HasPreviousValue() bool`

HasPreviousValue returns a boolean if a field has been set.

### SetPreviousValueNil

`func (o *IdentityAttributePreview) SetPreviousValueNil(b bool)`

 SetPreviousValueNil sets the value for PreviousValue to be an explicit nil

### UnsetPreviousValue
`func (o *IdentityAttributePreview) UnsetPreviousValue()`

UnsetPreviousValue ensures that no value is present for PreviousValue, not even an explicit nil
### GetErrorMessages

`func (o *IdentityAttributePreview) GetErrorMessages() []ErrorMessageDto`

GetErrorMessages returns the ErrorMessages field if non-nil, zero value otherwise.

### GetErrorMessagesOk

`func (o *IdentityAttributePreview) GetErrorMessagesOk() (*[]ErrorMessageDto, bool)`

GetErrorMessagesOk returns a tuple with the ErrorMessages field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetErrorMessages

`func (o *IdentityAttributePreview) SetErrorMessages(v []ErrorMessageDto)`

SetErrorMessages sets ErrorMessages field to given value.

### HasErrorMessages

`func (o *IdentityAttributePreview) HasErrorMessages() bool`

HasErrorMessages returns a boolean if a field has been set.

### SetErrorMessagesNil

`func (o *IdentityAttributePreview) SetErrorMessagesNil(b bool)`

 SetErrorMessagesNil sets the value for ErrorMessages to be an explicit nil

### UnsetErrorMessages
`func (o *IdentityAttributePreview) UnsetErrorMessages()`

UnsetErrorMessages ensures that no value is present for ErrorMessages, not even an explicit nil

