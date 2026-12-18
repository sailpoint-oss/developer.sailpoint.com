# HumanAccountCreateResponse

# HumanAccountCreateResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AccountRequestId** | **string** | Id of the tracking task for this request. Use it to read the request status. | 

## Methods

### NewHumanAccountCreateResponse

`func NewHumanAccountCreateResponse(accountRequestId string, ) *HumanAccountCreateResponse`

NewHumanAccountCreateResponse instantiates a new HumanAccountCreateResponse object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewHumanAccountCreateResponseWithDefaults

`func NewHumanAccountCreateResponseWithDefaults() *HumanAccountCreateResponse`

NewHumanAccountCreateResponseWithDefaults instantiates a new HumanAccountCreateResponse object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAccountRequestId

`func (o *HumanAccountCreateResponse) GetAccountRequestId() string`

GetAccountRequestId returns the AccountRequestId field if non-nil, zero value otherwise.

### GetAccountRequestIdOk

`func (o *HumanAccountCreateResponse) GetAccountRequestIdOk() (*string, bool)`

GetAccountRequestIdOk returns a tuple with the AccountRequestId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccountRequestId

`func (o *HumanAccountCreateResponse) SetAccountRequestId(v string)`

SetAccountRequestId sets AccountRequestId field to given value.



