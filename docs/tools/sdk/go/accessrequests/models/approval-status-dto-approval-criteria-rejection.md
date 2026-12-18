# ApprovalStatusDtoApprovalCriteriaRejection

# ApprovalStatusDtoApprovalCriteriaRejection

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**CalculationType** | Pointer to **string** | How the value is calculated. | [optional] 
**Value** | Pointer to **int64** | Number or percentage of rejecters needed. | [optional] 

## Methods

### NewApprovalStatusDtoApprovalCriteriaRejection

`func NewApprovalStatusDtoApprovalCriteriaRejection() *ApprovalStatusDtoApprovalCriteriaRejection`

NewApprovalStatusDtoApprovalCriteriaRejection instantiates a new ApprovalStatusDtoApprovalCriteriaRejection object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewApprovalStatusDtoApprovalCriteriaRejectionWithDefaults

`func NewApprovalStatusDtoApprovalCriteriaRejectionWithDefaults() *ApprovalStatusDtoApprovalCriteriaRejection`

NewApprovalStatusDtoApprovalCriteriaRejectionWithDefaults instantiates a new ApprovalStatusDtoApprovalCriteriaRejection object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetCalculationType

`func (o *ApprovalStatusDtoApprovalCriteriaRejection) GetCalculationType() string`

GetCalculationType returns the CalculationType field if non-nil, zero value otherwise.

### GetCalculationTypeOk

`func (o *ApprovalStatusDtoApprovalCriteriaRejection) GetCalculationTypeOk() (*string, bool)`

GetCalculationTypeOk returns a tuple with the CalculationType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCalculationType

`func (o *ApprovalStatusDtoApprovalCriteriaRejection) SetCalculationType(v string)`

SetCalculationType sets CalculationType field to given value.

### HasCalculationType

`func (o *ApprovalStatusDtoApprovalCriteriaRejection) HasCalculationType() bool`

HasCalculationType returns a boolean if a field has been set.

### GetValue

`func (o *ApprovalStatusDtoApprovalCriteriaRejection) GetValue() int64`

GetValue returns the Value field if non-nil, zero value otherwise.

### GetValueOk

`func (o *ApprovalStatusDtoApprovalCriteriaRejection) GetValueOk() (*int64, bool)`

GetValueOk returns a tuple with the Value field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetValue

`func (o *ApprovalStatusDtoApprovalCriteriaRejection) SetValue(v int64)`

SetValue sets Value field to given value.

### HasValue

`func (o *ApprovalStatusDtoApprovalCriteriaRejection) HasValue() bool`

HasValue returns a boolean if a field has been set.


