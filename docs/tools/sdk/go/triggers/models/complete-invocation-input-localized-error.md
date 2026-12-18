# CompleteInvocationInputLocalizedError

# CompleteInvocationInputLocalizedError

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Locale** | Pointer to **NullableString** | The locale for the message text, a BCP 47 language tag. | [optional] 
**LocaleOrigin** | Pointer to **NullableLocaleOrigin** |  | [optional] 
**Text** | Pointer to **string** | Text of the error message in the indicated locale. | [optional] 

## Methods

### NewCompleteInvocationInputLocalizedError

`func NewCompleteInvocationInputLocalizedError() *CompleteInvocationInputLocalizedError`

NewCompleteInvocationInputLocalizedError instantiates a new CompleteInvocationInputLocalizedError object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewCompleteInvocationInputLocalizedErrorWithDefaults

`func NewCompleteInvocationInputLocalizedErrorWithDefaults() *CompleteInvocationInputLocalizedError`

NewCompleteInvocationInputLocalizedErrorWithDefaults instantiates a new CompleteInvocationInputLocalizedError object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetLocale

`func (o *CompleteInvocationInputLocalizedError) GetLocale() string`

GetLocale returns the Locale field if non-nil, zero value otherwise.

### GetLocaleOk

`func (o *CompleteInvocationInputLocalizedError) GetLocaleOk() (*string, bool)`

GetLocaleOk returns a tuple with the Locale field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLocale

`func (o *CompleteInvocationInputLocalizedError) SetLocale(v string)`

SetLocale sets Locale field to given value.

### HasLocale

`func (o *CompleteInvocationInputLocalizedError) HasLocale() bool`

HasLocale returns a boolean if a field has been set.

### SetLocaleNil

`func (o *CompleteInvocationInputLocalizedError) SetLocaleNil(b bool)`

 SetLocaleNil sets the value for Locale to be an explicit nil

### UnsetLocale
`func (o *CompleteInvocationInputLocalizedError) UnsetLocale()`

UnsetLocale ensures that no value is present for Locale, not even an explicit nil
### GetLocaleOrigin

`func (o *CompleteInvocationInputLocalizedError) GetLocaleOrigin() LocaleOrigin`

GetLocaleOrigin returns the LocaleOrigin field if non-nil, zero value otherwise.

### GetLocaleOriginOk

`func (o *CompleteInvocationInputLocalizedError) GetLocaleOriginOk() (*LocaleOrigin, bool)`

GetLocaleOriginOk returns a tuple with the LocaleOrigin field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLocaleOrigin

`func (o *CompleteInvocationInputLocalizedError) SetLocaleOrigin(v LocaleOrigin)`

SetLocaleOrigin sets LocaleOrigin field to given value.

### HasLocaleOrigin

`func (o *CompleteInvocationInputLocalizedError) HasLocaleOrigin() bool`

HasLocaleOrigin returns a boolean if a field has been set.

### SetLocaleOriginNil

`func (o *CompleteInvocationInputLocalizedError) SetLocaleOriginNil(b bool)`

 SetLocaleOriginNil sets the value for LocaleOrigin to be an explicit nil

### UnsetLocaleOrigin
`func (o *CompleteInvocationInputLocalizedError) UnsetLocaleOrigin()`

UnsetLocaleOrigin ensures that no value is present for LocaleOrigin, not even an explicit nil
### GetText

`func (o *CompleteInvocationInputLocalizedError) GetText() string`

GetText returns the Text field if non-nil, zero value otherwise.

### GetTextOk

`func (o *CompleteInvocationInputLocalizedError) GetTextOk() (*string, bool)`

GetTextOk returns a tuple with the Text field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetText

`func (o *CompleteInvocationInputLocalizedError) SetText(v string)`

SetText sets Text field to given value.

### HasText

`func (o *CompleteInvocationInputLocalizedError) HasText() bool`

HasText returns a boolean if a field has been set.


