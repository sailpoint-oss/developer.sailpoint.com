# HumanAccountCreateStatus

# HumanAccountCreateStatus

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AccountRequestId** | Pointer to **string** | Id of the human account create request. | [optional] 
**RequestType** | Pointer to **string** | Kind of account request. Human account creation is CREATE_HUMAN_ACCOUNT. | [optional] 
**CreatedAt** | Pointer to **SailPointTime** | Date and time the request was created. | [optional] [readonly] 
**CompletedAt** | Pointer to **NullableTime** | Date and time the request completed. Null while the request is still in progress. | [optional] [readonly] 
**OverallStatus** | Pointer to **string** | Overall status of the request. PENDING while provisioning has not finished. Otherwise the tracking task completion status: SUCCESS, WARNING, ERROR, TERMINATED, or TEMPERROR. | [optional] 
**Requester** | Pointer to [**HumanAccountCreateStatusRequester**](human-account-create-status-requester) |  | [optional] 
**ApprovalRequestId** | Pointer to **NullableString** | Id of the approval request. Null when the request has no approval. | [optional] 
**AccountRequestPhases** | Pointer to [**[]HumanAccountRequestPhase**](human-account-request-phase) | Approval and provisioning phases of the request, in that order. | [optional] 
**ErrorDetails** | Pointer to **NullableString** | Error recorded on the request. Null when the request has no error. | [optional] 

## Methods

### NewHumanAccountCreateStatus

`func NewHumanAccountCreateStatus() *HumanAccountCreateStatus`

NewHumanAccountCreateStatus instantiates a new HumanAccountCreateStatus object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewHumanAccountCreateStatusWithDefaults

`func NewHumanAccountCreateStatusWithDefaults() *HumanAccountCreateStatus`

NewHumanAccountCreateStatusWithDefaults instantiates a new HumanAccountCreateStatus object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAccountRequestId

`func (o *HumanAccountCreateStatus) GetAccountRequestId() string`

GetAccountRequestId returns the AccountRequestId field if non-nil, zero value otherwise.

### GetAccountRequestIdOk

`func (o *HumanAccountCreateStatus) GetAccountRequestIdOk() (*string, bool)`

GetAccountRequestIdOk returns a tuple with the AccountRequestId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccountRequestId

`func (o *HumanAccountCreateStatus) SetAccountRequestId(v string)`

SetAccountRequestId sets AccountRequestId field to given value.

### HasAccountRequestId

`func (o *HumanAccountCreateStatus) HasAccountRequestId() bool`

HasAccountRequestId returns a boolean if a field has been set.

### GetRequestType

`func (o *HumanAccountCreateStatus) GetRequestType() string`

GetRequestType returns the RequestType field if non-nil, zero value otherwise.

### GetRequestTypeOk

`func (o *HumanAccountCreateStatus) GetRequestTypeOk() (*string, bool)`

GetRequestTypeOk returns a tuple with the RequestType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequestType

`func (o *HumanAccountCreateStatus) SetRequestType(v string)`

SetRequestType sets RequestType field to given value.

### HasRequestType

`func (o *HumanAccountCreateStatus) HasRequestType() bool`

HasRequestType returns a boolean if a field has been set.

### GetCreatedAt

`func (o *HumanAccountCreateStatus) GetCreatedAt() SailPointTime`

GetCreatedAt returns the CreatedAt field if non-nil, zero value otherwise.

### GetCreatedAtOk

`func (o *HumanAccountCreateStatus) GetCreatedAtOk() (*SailPointTime, bool)`

GetCreatedAtOk returns a tuple with the CreatedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreatedAt

`func (o *HumanAccountCreateStatus) SetCreatedAt(v SailPointTime)`

SetCreatedAt sets CreatedAt field to given value.

### HasCreatedAt

`func (o *HumanAccountCreateStatus) HasCreatedAt() bool`

HasCreatedAt returns a boolean if a field has been set.

### GetCompletedAt

`func (o *HumanAccountCreateStatus) GetCompletedAt() SailPointTime`

GetCompletedAt returns the CompletedAt field if non-nil, zero value otherwise.

### GetCompletedAtOk

`func (o *HumanAccountCreateStatus) GetCompletedAtOk() (*SailPointTime, bool)`

GetCompletedAtOk returns a tuple with the CompletedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCompletedAt

`func (o *HumanAccountCreateStatus) SetCompletedAt(v SailPointTime)`

SetCompletedAt sets CompletedAt field to given value.

### HasCompletedAt

`func (o *HumanAccountCreateStatus) HasCompletedAt() bool`

HasCompletedAt returns a boolean if a field has been set.

### SetCompletedAtNil

`func (o *HumanAccountCreateStatus) SetCompletedAtNil(b bool)`

 SetCompletedAtNil sets the value for CompletedAt to be an explicit nil

### UnsetCompletedAt
`func (o *HumanAccountCreateStatus) UnsetCompletedAt()`

UnsetCompletedAt ensures that no value is present for CompletedAt, not even an explicit nil
### GetOverallStatus

`func (o *HumanAccountCreateStatus) GetOverallStatus() string`

GetOverallStatus returns the OverallStatus field if non-nil, zero value otherwise.

### GetOverallStatusOk

`func (o *HumanAccountCreateStatus) GetOverallStatusOk() (*string, bool)`

GetOverallStatusOk returns a tuple with the OverallStatus field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOverallStatus

`func (o *HumanAccountCreateStatus) SetOverallStatus(v string)`

SetOverallStatus sets OverallStatus field to given value.

### HasOverallStatus

`func (o *HumanAccountCreateStatus) HasOverallStatus() bool`

HasOverallStatus returns a boolean if a field has been set.

### GetRequester

`func (o *HumanAccountCreateStatus) GetRequester() HumanAccountCreateStatusRequester`

GetRequester returns the Requester field if non-nil, zero value otherwise.

### GetRequesterOk

`func (o *HumanAccountCreateStatus) GetRequesterOk() (*HumanAccountCreateStatusRequester, bool)`

GetRequesterOk returns a tuple with the Requester field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequester

`func (o *HumanAccountCreateStatus) SetRequester(v HumanAccountCreateStatusRequester)`

SetRequester sets Requester field to given value.

### HasRequester

`func (o *HumanAccountCreateStatus) HasRequester() bool`

HasRequester returns a boolean if a field has been set.

### GetApprovalRequestId

`func (o *HumanAccountCreateStatus) GetApprovalRequestId() string`

GetApprovalRequestId returns the ApprovalRequestId field if non-nil, zero value otherwise.

### GetApprovalRequestIdOk

`func (o *HumanAccountCreateStatus) GetApprovalRequestIdOk() (*string, bool)`

GetApprovalRequestIdOk returns a tuple with the ApprovalRequestId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApprovalRequestId

`func (o *HumanAccountCreateStatus) SetApprovalRequestId(v string)`

SetApprovalRequestId sets ApprovalRequestId field to given value.

### HasApprovalRequestId

`func (o *HumanAccountCreateStatus) HasApprovalRequestId() bool`

HasApprovalRequestId returns a boolean if a field has been set.

### SetApprovalRequestIdNil

`func (o *HumanAccountCreateStatus) SetApprovalRequestIdNil(b bool)`

 SetApprovalRequestIdNil sets the value for ApprovalRequestId to be an explicit nil

### UnsetApprovalRequestId
`func (o *HumanAccountCreateStatus) UnsetApprovalRequestId()`

UnsetApprovalRequestId ensures that no value is present for ApprovalRequestId, not even an explicit nil
### GetAccountRequestPhases

`func (o *HumanAccountCreateStatus) GetAccountRequestPhases() []HumanAccountRequestPhase`

GetAccountRequestPhases returns the AccountRequestPhases field if non-nil, zero value otherwise.

### GetAccountRequestPhasesOk

`func (o *HumanAccountCreateStatus) GetAccountRequestPhasesOk() (*[]HumanAccountRequestPhase, bool)`

GetAccountRequestPhasesOk returns a tuple with the AccountRequestPhases field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccountRequestPhases

`func (o *HumanAccountCreateStatus) SetAccountRequestPhases(v []HumanAccountRequestPhase)`

SetAccountRequestPhases sets AccountRequestPhases field to given value.

### HasAccountRequestPhases

`func (o *HumanAccountCreateStatus) HasAccountRequestPhases() bool`

HasAccountRequestPhases returns a boolean if a field has been set.

### GetErrorDetails

`func (o *HumanAccountCreateStatus) GetErrorDetails() string`

GetErrorDetails returns the ErrorDetails field if non-nil, zero value otherwise.

### GetErrorDetailsOk

`func (o *HumanAccountCreateStatus) GetErrorDetailsOk() (*string, bool)`

GetErrorDetailsOk returns a tuple with the ErrorDetails field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetErrorDetails

`func (o *HumanAccountCreateStatus) SetErrorDetails(v string)`

SetErrorDetails sets ErrorDetails field to given value.

### HasErrorDetails

`func (o *HumanAccountCreateStatus) HasErrorDetails() bool`

HasErrorDetails returns a boolean if a field has been set.

### SetErrorDetailsNil

`func (o *HumanAccountCreateStatus) SetErrorDetailsNil(b bool)`

 SetErrorDetailsNil sets the value for ErrorDetails to be an explicit nil

### UnsetErrorDetails
`func (o *HumanAccountCreateStatus) UnsetErrorDetails()`

UnsetErrorDetails ensures that no value is present for ErrorDetails, not even an explicit nil

