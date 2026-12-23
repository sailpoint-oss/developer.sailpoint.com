# SourceResponseMeta

# SourceResponseMeta

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Warnings** | Pointer to [**[]SourceResponseMetaWarningsInner**](source-response-meta-warnings-inner) | Warnings that tell that optional data was not available, for example that the workgroup name could not be read. | [optional] 
**SkippedFields** | Pointer to **[]string** | Names of the fields that were skipped because of errors or warnings. | [optional] 
**AdditionalFields** | Pointer to **[]string** | Names of the fields that are available with the full detail level but are left out of this (slim) response. | [optional] 

## Methods

### NewSourceResponseMeta

`func NewSourceResponseMeta() *SourceResponseMeta`

NewSourceResponseMeta instantiates a new SourceResponseMeta object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSourceResponseMetaWithDefaults

`func NewSourceResponseMetaWithDefaults() *SourceResponseMeta`

NewSourceResponseMetaWithDefaults instantiates a new SourceResponseMeta object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetWarnings

`func (o *SourceResponseMeta) GetWarnings() []SourceResponseMetaWarningsInner`

GetWarnings returns the Warnings field if non-nil, zero value otherwise.

### GetWarningsOk

`func (o *SourceResponseMeta) GetWarningsOk() (*[]SourceResponseMetaWarningsInner, bool)`

GetWarningsOk returns a tuple with the Warnings field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetWarnings

`func (o *SourceResponseMeta) SetWarnings(v []SourceResponseMetaWarningsInner)`

SetWarnings sets Warnings field to given value.

### HasWarnings

`func (o *SourceResponseMeta) HasWarnings() bool`

HasWarnings returns a boolean if a field has been set.

### SetWarningsNil

`func (o *SourceResponseMeta) SetWarningsNil(b bool)`

 SetWarningsNil sets the value for Warnings to be an explicit nil

### UnsetWarnings
`func (o *SourceResponseMeta) UnsetWarnings()`

UnsetWarnings ensures that no value is present for Warnings, not even an explicit nil
### GetSkippedFields

`func (o *SourceResponseMeta) GetSkippedFields() []string`

GetSkippedFields returns the SkippedFields field if non-nil, zero value otherwise.

### GetSkippedFieldsOk

`func (o *SourceResponseMeta) GetSkippedFieldsOk() (*[]string, bool)`

GetSkippedFieldsOk returns a tuple with the SkippedFields field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSkippedFields

`func (o *SourceResponseMeta) SetSkippedFields(v []string)`

SetSkippedFields sets SkippedFields field to given value.

### HasSkippedFields

`func (o *SourceResponseMeta) HasSkippedFields() bool`

HasSkippedFields returns a boolean if a field has been set.

### SetSkippedFieldsNil

`func (o *SourceResponseMeta) SetSkippedFieldsNil(b bool)`

 SetSkippedFieldsNil sets the value for SkippedFields to be an explicit nil

### UnsetSkippedFields
`func (o *SourceResponseMeta) UnsetSkippedFields()`

UnsetSkippedFields ensures that no value is present for SkippedFields, not even an explicit nil
### GetAdditionalFields

`func (o *SourceResponseMeta) GetAdditionalFields() []string`

GetAdditionalFields returns the AdditionalFields field if non-nil, zero value otherwise.

### GetAdditionalFieldsOk

`func (o *SourceResponseMeta) GetAdditionalFieldsOk() (*[]string, bool)`

GetAdditionalFieldsOk returns a tuple with the AdditionalFields field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAdditionalFields

`func (o *SourceResponseMeta) SetAdditionalFields(v []string)`

SetAdditionalFields sets AdditionalFields field to given value.

### HasAdditionalFields

`func (o *SourceResponseMeta) HasAdditionalFields() bool`

HasAdditionalFields returns a boolean if a field has been set.

### SetAdditionalFieldsNil

`func (o *SourceResponseMeta) SetAdditionalFieldsNil(b bool)`

 SetAdditionalFieldsNil sets the value for AdditionalFields to be an explicit nil

### UnsetAdditionalFields
`func (o *SourceResponseMeta) UnsetAdditionalFields()`

UnsetAdditionalFields ensures that no value is present for AdditionalFields, not even an explicit nil

