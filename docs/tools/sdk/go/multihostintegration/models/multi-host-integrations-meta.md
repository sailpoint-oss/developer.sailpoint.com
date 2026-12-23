# MultiHostIntegrationsMeta

# MultiHostIntegrationsMeta

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Warnings** | Pointer to [**[]SourceMetaWarningsInner**](source-meta-warnings-inner) | Warnings that tell that optional data was not available, for example that the workgroup name could not be read. | [optional] 
**SkippedFields** | Pointer to **[]string** | Names of the fields that were skipped because of errors or warnings. | [optional] 
**AdditionalFields** | Pointer to **[]string** | Names of the fields that are available with the full detail level but are left out of this (slim) response. | [optional] 

## Methods

### NewMultiHostIntegrationsMeta

`func NewMultiHostIntegrationsMeta() *MultiHostIntegrationsMeta`

NewMultiHostIntegrationsMeta instantiates a new MultiHostIntegrationsMeta object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewMultiHostIntegrationsMetaWithDefaults

`func NewMultiHostIntegrationsMetaWithDefaults() *MultiHostIntegrationsMeta`

NewMultiHostIntegrationsMetaWithDefaults instantiates a new MultiHostIntegrationsMeta object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetWarnings

`func (o *MultiHostIntegrationsMeta) GetWarnings() []SourceMetaWarningsInner`

GetWarnings returns the Warnings field if non-nil, zero value otherwise.

### GetWarningsOk

`func (o *MultiHostIntegrationsMeta) GetWarningsOk() (*[]SourceMetaWarningsInner, bool)`

GetWarningsOk returns a tuple with the Warnings field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetWarnings

`func (o *MultiHostIntegrationsMeta) SetWarnings(v []SourceMetaWarningsInner)`

SetWarnings sets Warnings field to given value.

### HasWarnings

`func (o *MultiHostIntegrationsMeta) HasWarnings() bool`

HasWarnings returns a boolean if a field has been set.

### SetWarningsNil

`func (o *MultiHostIntegrationsMeta) SetWarningsNil(b bool)`

 SetWarningsNil sets the value for Warnings to be an explicit nil

### UnsetWarnings
`func (o *MultiHostIntegrationsMeta) UnsetWarnings()`

UnsetWarnings ensures that no value is present for Warnings, not even an explicit nil
### GetSkippedFields

`func (o *MultiHostIntegrationsMeta) GetSkippedFields() []string`

GetSkippedFields returns the SkippedFields field if non-nil, zero value otherwise.

### GetSkippedFieldsOk

`func (o *MultiHostIntegrationsMeta) GetSkippedFieldsOk() (*[]string, bool)`

GetSkippedFieldsOk returns a tuple with the SkippedFields field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSkippedFields

`func (o *MultiHostIntegrationsMeta) SetSkippedFields(v []string)`

SetSkippedFields sets SkippedFields field to given value.

### HasSkippedFields

`func (o *MultiHostIntegrationsMeta) HasSkippedFields() bool`

HasSkippedFields returns a boolean if a field has been set.

### SetSkippedFieldsNil

`func (o *MultiHostIntegrationsMeta) SetSkippedFieldsNil(b bool)`

 SetSkippedFieldsNil sets the value for SkippedFields to be an explicit nil

### UnsetSkippedFields
`func (o *MultiHostIntegrationsMeta) UnsetSkippedFields()`

UnsetSkippedFields ensures that no value is present for SkippedFields, not even an explicit nil
### GetAdditionalFields

`func (o *MultiHostIntegrationsMeta) GetAdditionalFields() []string`

GetAdditionalFields returns the AdditionalFields field if non-nil, zero value otherwise.

### GetAdditionalFieldsOk

`func (o *MultiHostIntegrationsMeta) GetAdditionalFieldsOk() (*[]string, bool)`

GetAdditionalFieldsOk returns a tuple with the AdditionalFields field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAdditionalFields

`func (o *MultiHostIntegrationsMeta) SetAdditionalFields(v []string)`

SetAdditionalFields sets AdditionalFields field to given value.

### HasAdditionalFields

`func (o *MultiHostIntegrationsMeta) HasAdditionalFields() bool`

HasAdditionalFields returns a boolean if a field has been set.

### SetAdditionalFieldsNil

`func (o *MultiHostIntegrationsMeta) SetAdditionalFieldsNil(b bool)`

 SetAdditionalFieldsNil sets the value for AdditionalFields to be an explicit nil

### UnsetAdditionalFields
`func (o *MultiHostIntegrationsMeta) UnsetAdditionalFields()`

UnsetAdditionalFields ensures that no value is present for AdditionalFields, not even an explicit nil

