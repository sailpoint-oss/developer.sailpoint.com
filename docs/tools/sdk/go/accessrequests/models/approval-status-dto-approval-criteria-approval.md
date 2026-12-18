# ApprovalStatusDtoApprovalCriteriaApproval

# ApprovalStatusDtoApprovalCriteriaApproval

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**CalculationType** | Pointer to **string** | How the value is calculated. | [optional] 
**Value** | Pointer to **int64** | Number or percentage of approvers needed. | [optional] 

## Methods

### NewApprovalStatusDtoApprovalCriteriaApproval

`func NewApprovalStatusDtoApprovalCriteriaApproval() *ApprovalStatusDtoApprovalCriteriaApproval`

NewApprovalStatusDtoApprovalCriteriaApproval instantiates a new ApprovalStatusDtoApprovalCriteriaApproval object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewApprovalStatusDtoApprovalCriteriaApprovalWithDefaults

`func NewApprovalStatusDtoApprovalCriteriaApprovalWithDefaults() *ApprovalStatusDtoApprovalCriteriaApproval`

NewApprovalStatusDtoApprovalCriteriaApprovalWithDefaults instantiates a new ApprovalStatusDtoApprovalCriteriaApproval object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetCalculationType

`func (o *ApprovalStatusDtoApprovalCriteriaApproval) GetCalculationType() string`

GetCalculationType returns the CalculationType field if non-nil, zero value otherwise.

### GetCalculationTypeOk

`func (o *ApprovalStatusDtoApprovalCriteriaApproval) GetCalculationTypeOk() (*string, bool)`

GetCalculationTypeOk returns a tuple with the CalculationType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCalculationType

`func (o *ApprovalStatusDtoApprovalCriteriaApproval) SetCalculationType(v string)`

SetCalculationType sets CalculationType field to given value.

### HasCalculationType

`func (o *ApprovalStatusDtoApprovalCriteriaApproval) HasCalculationType() bool`

HasCalculationType returns a boolean if a field has been set.

### GetValue

`func (o *ApprovalStatusDtoApprovalCriteriaApproval) GetValue() int64`

GetValue returns the Value field if non-nil, zero value otherwise.

### GetValueOk

`func (o *ApprovalStatusDtoApprovalCriteriaApproval) GetValueOk() (*int64, bool)`

GetValueOk returns a tuple with the Value field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetValue

`func (o *ApprovalStatusDtoApprovalCriteriaApproval) SetValue(v int64)`

SetValue sets Value field to given value.

### HasValue

`func (o *ApprovalStatusDtoApprovalCriteriaApproval) HasValue() bool`

HasValue returns a boolean if a field has been set.


