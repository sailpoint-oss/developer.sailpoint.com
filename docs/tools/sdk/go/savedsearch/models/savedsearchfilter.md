# Savedsearchfilter

# Savedsearchfilter

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | Pointer to **string** | Type of the filter. Additional values may be added in the future without notice. | [optional] 
**Filters** | Pointer to [**[]Savedsearchfilter**](savedsearchfilter) | Filters that are combined by an `OR` filter. This is null for other filter types. | [optional] 
**Range** | Pointer to [**NullableSavedsearchfilterRange**](savedsearchfilter-range) |  | [optional] 
**Terms** | Pointer to **[]string** | The terms to be filtered. This is null when the filter type is not `TERMS`. | [optional] 
**MatchAny** | Pointer to **bool** | Indicates whether a document matches when it matches any of the terms. | [optional] [default to false]
**Exclude** | Pointer to **bool** | Indicates if the filter excludes results. | [optional] [default to false]

## Methods

### NewSavedsearchfilter

`func NewSavedsearchfilter() *Savedsearchfilter`

NewSavedsearchfilter instantiates a new Savedsearchfilter object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSavedsearchfilterWithDefaults

`func NewSavedsearchfilterWithDefaults() *Savedsearchfilter`

NewSavedsearchfilterWithDefaults instantiates a new Savedsearchfilter object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *Savedsearchfilter) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *Savedsearchfilter) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *Savedsearchfilter) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *Savedsearchfilter) HasType() bool`

HasType returns a boolean if a field has been set.

### GetFilters

`func (o *Savedsearchfilter) GetFilters() []Savedsearchfilter`

GetFilters returns the Filters field if non-nil, zero value otherwise.

### GetFiltersOk

`func (o *Savedsearchfilter) GetFiltersOk() (*[]Savedsearchfilter, bool)`

GetFiltersOk returns a tuple with the Filters field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFilters

`func (o *Savedsearchfilter) SetFilters(v []Savedsearchfilter)`

SetFilters sets Filters field to given value.

### HasFilters

`func (o *Savedsearchfilter) HasFilters() bool`

HasFilters returns a boolean if a field has been set.

### SetFiltersNil

`func (o *Savedsearchfilter) SetFiltersNil(b bool)`

 SetFiltersNil sets the value for Filters to be an explicit nil

### UnsetFilters
`func (o *Savedsearchfilter) UnsetFilters()`

UnsetFilters ensures that no value is present for Filters, not even an explicit nil
### GetRange

`func (o *Savedsearchfilter) GetRange() SavedsearchfilterRange`

GetRange returns the Range field if non-nil, zero value otherwise.

### GetRangeOk

`func (o *Savedsearchfilter) GetRangeOk() (*SavedsearchfilterRange, bool)`

GetRangeOk returns a tuple with the Range field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRange

`func (o *Savedsearchfilter) SetRange(v SavedsearchfilterRange)`

SetRange sets Range field to given value.

### HasRange

`func (o *Savedsearchfilter) HasRange() bool`

HasRange returns a boolean if a field has been set.

### SetRangeNil

`func (o *Savedsearchfilter) SetRangeNil(b bool)`

 SetRangeNil sets the value for Range to be an explicit nil

### UnsetRange
`func (o *Savedsearchfilter) UnsetRange()`

UnsetRange ensures that no value is present for Range, not even an explicit nil
### GetTerms

`func (o *Savedsearchfilter) GetTerms() []string`

GetTerms returns the Terms field if non-nil, zero value otherwise.

### GetTermsOk

`func (o *Savedsearchfilter) GetTermsOk() (*[]string, bool)`

GetTermsOk returns a tuple with the Terms field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTerms

`func (o *Savedsearchfilter) SetTerms(v []string)`

SetTerms sets Terms field to given value.

### HasTerms

`func (o *Savedsearchfilter) HasTerms() bool`

HasTerms returns a boolean if a field has been set.

### SetTermsNil

`func (o *Savedsearchfilter) SetTermsNil(b bool)`

 SetTermsNil sets the value for Terms to be an explicit nil

### UnsetTerms
`func (o *Savedsearchfilter) UnsetTerms()`

UnsetTerms ensures that no value is present for Terms, not even an explicit nil
### GetMatchAny

`func (o *Savedsearchfilter) GetMatchAny() bool`

GetMatchAny returns the MatchAny field if non-nil, zero value otherwise.

### GetMatchAnyOk

`func (o *Savedsearchfilter) GetMatchAnyOk() (*bool, bool)`

GetMatchAnyOk returns a tuple with the MatchAny field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMatchAny

`func (o *Savedsearchfilter) SetMatchAny(v bool)`

SetMatchAny sets MatchAny field to given value.

### HasMatchAny

`func (o *Savedsearchfilter) HasMatchAny() bool`

HasMatchAny returns a boolean if a field has been set.

### GetExclude

`func (o *Savedsearchfilter) GetExclude() bool`

GetExclude returns the Exclude field if non-nil, zero value otherwise.

### GetExcludeOk

`func (o *Savedsearchfilter) GetExcludeOk() (*bool, bool)`

GetExcludeOk returns a tuple with the Exclude field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetExclude

`func (o *Savedsearchfilter) SetExclude(v bool)`

SetExclude sets Exclude field to given value.

### HasExclude

`func (o *Savedsearchfilter) HasExclude() bool`

HasExclude returns a boolean if a field has been set.


