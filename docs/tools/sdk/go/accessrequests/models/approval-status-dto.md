# ApprovalStatusDto

# ApprovalStatusDto

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ApprovalId** | Pointer to **NullableString** | Unique identifier for the approval. May be null; use the `approvalIds` list on the item status to get the populated approval IDs. | [optional] 
**Forwarded** | Pointer to **bool** | True if the request for this item was forwarded from one owner to another. | [optional] [default to false]
**ForwardHistory** | Pointer to [**[]ApprovalForwardHistory**](approval-forward-history) | The history of approval forward action. | [optional] 
**OriginalOwner** | Pointer to [**NullableIdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**CurrentOwner** | Pointer to [**NullableIdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**CurrentOwners** | Pointer to [**[]ApprovalOwnerGroupReference**](approval-owner-group-reference) | Current owners of the work item, when it is assigned to several owners or owner groups. | [optional] 
**ReviewedBy** | Pointer to [**NullableIdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**ReviewedByIdentities** | Pointer to [**[]ApprovalDecisionReference**](approval-decision-reference) | Identities or groups that reviewed the item, with their decisions. | [optional] 
**Modified** | Pointer to **NullableTime** | Time at which item was modified. | [optional] 
**Status** | Pointer to **ManualWorkItemState** |  | [optional] 
**Scheme** | Pointer to **ApprovalScheme** |  | [optional] 
**ErrorMessages** | Pointer to [**[]ErrorMessageDto**](error-message-dto) | If the request failed, includes any error messages that were generated. | [optional] 
**Comment** | Pointer to **NullableString** | Comment, if any, provided by the approver. | [optional] 
**ApproverComments** | Pointer to [**[]ApprovalStatusDtoApproverCommentsInner**](approval-status-dto-approver-comments-inner) | Comments added by approvers on this approval step. | [optional] 
**StartDate** | Pointer to **NullableTime** | The date the access is scheduled to be provisioned (sunrise date), if one was requested. | [optional] 
**RemoveDate** | Pointer to **NullableTime** | The date the role or access profile or entitlement is no longer assigned to the specified identity. | [optional] 
**TimeoutConfig** | Pointer to [**NullableApprovalStatusDtoTimeoutConfig**](approval-status-dto-timeout-config) |  | [optional] 
**ApprovalCriteria** | Pointer to [**NullableApprovalStatusDtoApprovalCriteria**](approval-status-dto-approval-criteria) |  | [optional] 

## Methods

### NewApprovalStatusDto

`func NewApprovalStatusDto() *ApprovalStatusDto`

NewApprovalStatusDto instantiates a new ApprovalStatusDto object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewApprovalStatusDtoWithDefaults

`func NewApprovalStatusDtoWithDefaults() *ApprovalStatusDto`

NewApprovalStatusDtoWithDefaults instantiates a new ApprovalStatusDto object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetApprovalId

`func (o *ApprovalStatusDto) GetApprovalId() string`

GetApprovalId returns the ApprovalId field if non-nil, zero value otherwise.

### GetApprovalIdOk

`func (o *ApprovalStatusDto) GetApprovalIdOk() (*string, bool)`

GetApprovalIdOk returns a tuple with the ApprovalId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApprovalId

`func (o *ApprovalStatusDto) SetApprovalId(v string)`

SetApprovalId sets ApprovalId field to given value.

### HasApprovalId

`func (o *ApprovalStatusDto) HasApprovalId() bool`

HasApprovalId returns a boolean if a field has been set.

### SetApprovalIdNil

`func (o *ApprovalStatusDto) SetApprovalIdNil(b bool)`

 SetApprovalIdNil sets the value for ApprovalId to be an explicit nil

### UnsetApprovalId
`func (o *ApprovalStatusDto) UnsetApprovalId()`

UnsetApprovalId ensures that no value is present for ApprovalId, not even an explicit nil
### GetForwarded

`func (o *ApprovalStatusDto) GetForwarded() bool`

GetForwarded returns the Forwarded field if non-nil, zero value otherwise.

### GetForwardedOk

`func (o *ApprovalStatusDto) GetForwardedOk() (*bool, bool)`

GetForwardedOk returns a tuple with the Forwarded field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetForwarded

`func (o *ApprovalStatusDto) SetForwarded(v bool)`

SetForwarded sets Forwarded field to given value.

### HasForwarded

`func (o *ApprovalStatusDto) HasForwarded() bool`

HasForwarded returns a boolean if a field has been set.

### GetForwardHistory

`func (o *ApprovalStatusDto) GetForwardHistory() []ApprovalForwardHistory`

GetForwardHistory returns the ForwardHistory field if non-nil, zero value otherwise.

### GetForwardHistoryOk

`func (o *ApprovalStatusDto) GetForwardHistoryOk() (*[]ApprovalForwardHistory, bool)`

GetForwardHistoryOk returns a tuple with the ForwardHistory field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetForwardHistory

`func (o *ApprovalStatusDto) SetForwardHistory(v []ApprovalForwardHistory)`

SetForwardHistory sets ForwardHistory field to given value.

### HasForwardHistory

`func (o *ApprovalStatusDto) HasForwardHistory() bool`

HasForwardHistory returns a boolean if a field has been set.

### SetForwardHistoryNil

`func (o *ApprovalStatusDto) SetForwardHistoryNil(b bool)`

 SetForwardHistoryNil sets the value for ForwardHistory to be an explicit nil

### UnsetForwardHistory
`func (o *ApprovalStatusDto) UnsetForwardHistory()`

UnsetForwardHistory ensures that no value is present for ForwardHistory, not even an explicit nil
### GetOriginalOwner

`func (o *ApprovalStatusDto) GetOriginalOwner() IdentityReferenceWithEmail`

GetOriginalOwner returns the OriginalOwner field if non-nil, zero value otherwise.

### GetOriginalOwnerOk

`func (o *ApprovalStatusDto) GetOriginalOwnerOk() (*IdentityReferenceWithEmail, bool)`

GetOriginalOwnerOk returns a tuple with the OriginalOwner field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOriginalOwner

`func (o *ApprovalStatusDto) SetOriginalOwner(v IdentityReferenceWithEmail)`

SetOriginalOwner sets OriginalOwner field to given value.

### HasOriginalOwner

`func (o *ApprovalStatusDto) HasOriginalOwner() bool`

HasOriginalOwner returns a boolean if a field has been set.

### SetOriginalOwnerNil

`func (o *ApprovalStatusDto) SetOriginalOwnerNil(b bool)`

 SetOriginalOwnerNil sets the value for OriginalOwner to be an explicit nil

### UnsetOriginalOwner
`func (o *ApprovalStatusDto) UnsetOriginalOwner()`

UnsetOriginalOwner ensures that no value is present for OriginalOwner, not even an explicit nil
### GetCurrentOwner

`func (o *ApprovalStatusDto) GetCurrentOwner() IdentityReferenceWithEmail`

GetCurrentOwner returns the CurrentOwner field if non-nil, zero value otherwise.

### GetCurrentOwnerOk

`func (o *ApprovalStatusDto) GetCurrentOwnerOk() (*IdentityReferenceWithEmail, bool)`

GetCurrentOwnerOk returns a tuple with the CurrentOwner field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCurrentOwner

`func (o *ApprovalStatusDto) SetCurrentOwner(v IdentityReferenceWithEmail)`

SetCurrentOwner sets CurrentOwner field to given value.

### HasCurrentOwner

`func (o *ApprovalStatusDto) HasCurrentOwner() bool`

HasCurrentOwner returns a boolean if a field has been set.

### SetCurrentOwnerNil

`func (o *ApprovalStatusDto) SetCurrentOwnerNil(b bool)`

 SetCurrentOwnerNil sets the value for CurrentOwner to be an explicit nil

### UnsetCurrentOwner
`func (o *ApprovalStatusDto) UnsetCurrentOwner()`

UnsetCurrentOwner ensures that no value is present for CurrentOwner, not even an explicit nil
### GetCurrentOwners

`func (o *ApprovalStatusDto) GetCurrentOwners() []ApprovalOwnerGroupReference`

GetCurrentOwners returns the CurrentOwners field if non-nil, zero value otherwise.

### GetCurrentOwnersOk

`func (o *ApprovalStatusDto) GetCurrentOwnersOk() (*[]ApprovalOwnerGroupReference, bool)`

GetCurrentOwnersOk returns a tuple with the CurrentOwners field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCurrentOwners

`func (o *ApprovalStatusDto) SetCurrentOwners(v []ApprovalOwnerGroupReference)`

SetCurrentOwners sets CurrentOwners field to given value.

### HasCurrentOwners

`func (o *ApprovalStatusDto) HasCurrentOwners() bool`

HasCurrentOwners returns a boolean if a field has been set.

### SetCurrentOwnersNil

`func (o *ApprovalStatusDto) SetCurrentOwnersNil(b bool)`

 SetCurrentOwnersNil sets the value for CurrentOwners to be an explicit nil

### UnsetCurrentOwners
`func (o *ApprovalStatusDto) UnsetCurrentOwners()`

UnsetCurrentOwners ensures that no value is present for CurrentOwners, not even an explicit nil
### GetReviewedBy

`func (o *ApprovalStatusDto) GetReviewedBy() IdentityReferenceWithEmail`

GetReviewedBy returns the ReviewedBy field if non-nil, zero value otherwise.

### GetReviewedByOk

`func (o *ApprovalStatusDto) GetReviewedByOk() (*IdentityReferenceWithEmail, bool)`

GetReviewedByOk returns a tuple with the ReviewedBy field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReviewedBy

`func (o *ApprovalStatusDto) SetReviewedBy(v IdentityReferenceWithEmail)`

SetReviewedBy sets ReviewedBy field to given value.

### HasReviewedBy

`func (o *ApprovalStatusDto) HasReviewedBy() bool`

HasReviewedBy returns a boolean if a field has been set.

### SetReviewedByNil

`func (o *ApprovalStatusDto) SetReviewedByNil(b bool)`

 SetReviewedByNil sets the value for ReviewedBy to be an explicit nil

### UnsetReviewedBy
`func (o *ApprovalStatusDto) UnsetReviewedBy()`

UnsetReviewedBy ensures that no value is present for ReviewedBy, not even an explicit nil
### GetReviewedByIdentities

`func (o *ApprovalStatusDto) GetReviewedByIdentities() []ApprovalDecisionReference`

GetReviewedByIdentities returns the ReviewedByIdentities field if non-nil, zero value otherwise.

### GetReviewedByIdentitiesOk

`func (o *ApprovalStatusDto) GetReviewedByIdentitiesOk() (*[]ApprovalDecisionReference, bool)`

GetReviewedByIdentitiesOk returns a tuple with the ReviewedByIdentities field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReviewedByIdentities

`func (o *ApprovalStatusDto) SetReviewedByIdentities(v []ApprovalDecisionReference)`

SetReviewedByIdentities sets ReviewedByIdentities field to given value.

### HasReviewedByIdentities

`func (o *ApprovalStatusDto) HasReviewedByIdentities() bool`

HasReviewedByIdentities returns a boolean if a field has been set.

### SetReviewedByIdentitiesNil

`func (o *ApprovalStatusDto) SetReviewedByIdentitiesNil(b bool)`

 SetReviewedByIdentitiesNil sets the value for ReviewedByIdentities to be an explicit nil

### UnsetReviewedByIdentities
`func (o *ApprovalStatusDto) UnsetReviewedByIdentities()`

UnsetReviewedByIdentities ensures that no value is present for ReviewedByIdentities, not even an explicit nil
### GetModified

`func (o *ApprovalStatusDto) GetModified() SailPointTime`

GetModified returns the Modified field if non-nil, zero value otherwise.

### GetModifiedOk

`func (o *ApprovalStatusDto) GetModifiedOk() (*SailPointTime, bool)`

GetModifiedOk returns a tuple with the Modified field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetModified

`func (o *ApprovalStatusDto) SetModified(v SailPointTime)`

SetModified sets Modified field to given value.

### HasModified

`func (o *ApprovalStatusDto) HasModified() bool`

HasModified returns a boolean if a field has been set.

### SetModifiedNil

`func (o *ApprovalStatusDto) SetModifiedNil(b bool)`

 SetModifiedNil sets the value for Modified to be an explicit nil

### UnsetModified
`func (o *ApprovalStatusDto) UnsetModified()`

UnsetModified ensures that no value is present for Modified, not even an explicit nil
### GetStatus

`func (o *ApprovalStatusDto) GetStatus() ManualWorkItemState`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *ApprovalStatusDto) GetStatusOk() (*ManualWorkItemState, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *ApprovalStatusDto) SetStatus(v ManualWorkItemState)`

SetStatus sets Status field to given value.

### HasStatus

`func (o *ApprovalStatusDto) HasStatus() bool`

HasStatus returns a boolean if a field has been set.

### GetScheme

`func (o *ApprovalStatusDto) GetScheme() ApprovalScheme`

GetScheme returns the Scheme field if non-nil, zero value otherwise.

### GetSchemeOk

`func (o *ApprovalStatusDto) GetSchemeOk() (*ApprovalScheme, bool)`

GetSchemeOk returns a tuple with the Scheme field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetScheme

`func (o *ApprovalStatusDto) SetScheme(v ApprovalScheme)`

SetScheme sets Scheme field to given value.

### HasScheme

`func (o *ApprovalStatusDto) HasScheme() bool`

HasScheme returns a boolean if a field has been set.

### GetErrorMessages

`func (o *ApprovalStatusDto) GetErrorMessages() []ErrorMessageDto`

GetErrorMessages returns the ErrorMessages field if non-nil, zero value otherwise.

### GetErrorMessagesOk

`func (o *ApprovalStatusDto) GetErrorMessagesOk() (*[]ErrorMessageDto, bool)`

GetErrorMessagesOk returns a tuple with the ErrorMessages field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetErrorMessages

`func (o *ApprovalStatusDto) SetErrorMessages(v []ErrorMessageDto)`

SetErrorMessages sets ErrorMessages field to given value.

### HasErrorMessages

`func (o *ApprovalStatusDto) HasErrorMessages() bool`

HasErrorMessages returns a boolean if a field has been set.

### SetErrorMessagesNil

`func (o *ApprovalStatusDto) SetErrorMessagesNil(b bool)`

 SetErrorMessagesNil sets the value for ErrorMessages to be an explicit nil

### UnsetErrorMessages
`func (o *ApprovalStatusDto) UnsetErrorMessages()`

UnsetErrorMessages ensures that no value is present for ErrorMessages, not even an explicit nil
### GetComment

`func (o *ApprovalStatusDto) GetComment() string`

GetComment returns the Comment field if non-nil, zero value otherwise.

### GetCommentOk

`func (o *ApprovalStatusDto) GetCommentOk() (*string, bool)`

GetCommentOk returns a tuple with the Comment field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetComment

`func (o *ApprovalStatusDto) SetComment(v string)`

SetComment sets Comment field to given value.

### HasComment

`func (o *ApprovalStatusDto) HasComment() bool`

HasComment returns a boolean if a field has been set.

### SetCommentNil

`func (o *ApprovalStatusDto) SetCommentNil(b bool)`

 SetCommentNil sets the value for Comment to be an explicit nil

### UnsetComment
`func (o *ApprovalStatusDto) UnsetComment()`

UnsetComment ensures that no value is present for Comment, not even an explicit nil
### GetApproverComments

`func (o *ApprovalStatusDto) GetApproverComments() []ApprovalStatusDtoApproverCommentsInner`

GetApproverComments returns the ApproverComments field if non-nil, zero value otherwise.

### GetApproverCommentsOk

`func (o *ApprovalStatusDto) GetApproverCommentsOk() (*[]ApprovalStatusDtoApproverCommentsInner, bool)`

GetApproverCommentsOk returns a tuple with the ApproverComments field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApproverComments

`func (o *ApprovalStatusDto) SetApproverComments(v []ApprovalStatusDtoApproverCommentsInner)`

SetApproverComments sets ApproverComments field to given value.

### HasApproverComments

`func (o *ApprovalStatusDto) HasApproverComments() bool`

HasApproverComments returns a boolean if a field has been set.

### SetApproverCommentsNil

`func (o *ApprovalStatusDto) SetApproverCommentsNil(b bool)`

 SetApproverCommentsNil sets the value for ApproverComments to be an explicit nil

### UnsetApproverComments
`func (o *ApprovalStatusDto) UnsetApproverComments()`

UnsetApproverComments ensures that no value is present for ApproverComments, not even an explicit nil
### GetStartDate

`func (o *ApprovalStatusDto) GetStartDate() SailPointTime`

GetStartDate returns the StartDate field if non-nil, zero value otherwise.

### GetStartDateOk

`func (o *ApprovalStatusDto) GetStartDateOk() (*SailPointTime, bool)`

GetStartDateOk returns a tuple with the StartDate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStartDate

`func (o *ApprovalStatusDto) SetStartDate(v SailPointTime)`

SetStartDate sets StartDate field to given value.

### HasStartDate

`func (o *ApprovalStatusDto) HasStartDate() bool`

HasStartDate returns a boolean if a field has been set.

### SetStartDateNil

`func (o *ApprovalStatusDto) SetStartDateNil(b bool)`

 SetStartDateNil sets the value for StartDate to be an explicit nil

### UnsetStartDate
`func (o *ApprovalStatusDto) UnsetStartDate()`

UnsetStartDate ensures that no value is present for StartDate, not even an explicit nil
### GetRemoveDate

`func (o *ApprovalStatusDto) GetRemoveDate() SailPointTime`

GetRemoveDate returns the RemoveDate field if non-nil, zero value otherwise.

### GetRemoveDateOk

`func (o *ApprovalStatusDto) GetRemoveDateOk() (*SailPointTime, bool)`

GetRemoveDateOk returns a tuple with the RemoveDate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRemoveDate

`func (o *ApprovalStatusDto) SetRemoveDate(v SailPointTime)`

SetRemoveDate sets RemoveDate field to given value.

### HasRemoveDate

`func (o *ApprovalStatusDto) HasRemoveDate() bool`

HasRemoveDate returns a boolean if a field has been set.

### SetRemoveDateNil

`func (o *ApprovalStatusDto) SetRemoveDateNil(b bool)`

 SetRemoveDateNil sets the value for RemoveDate to be an explicit nil

### UnsetRemoveDate
`func (o *ApprovalStatusDto) UnsetRemoveDate()`

UnsetRemoveDate ensures that no value is present for RemoveDate, not even an explicit nil
### GetTimeoutConfig

`func (o *ApprovalStatusDto) GetTimeoutConfig() ApprovalStatusDtoTimeoutConfig`

GetTimeoutConfig returns the TimeoutConfig field if non-nil, zero value otherwise.

### GetTimeoutConfigOk

`func (o *ApprovalStatusDto) GetTimeoutConfigOk() (*ApprovalStatusDtoTimeoutConfig, bool)`

GetTimeoutConfigOk returns a tuple with the TimeoutConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTimeoutConfig

`func (o *ApprovalStatusDto) SetTimeoutConfig(v ApprovalStatusDtoTimeoutConfig)`

SetTimeoutConfig sets TimeoutConfig field to given value.

### HasTimeoutConfig

`func (o *ApprovalStatusDto) HasTimeoutConfig() bool`

HasTimeoutConfig returns a boolean if a field has been set.

### SetTimeoutConfigNil

`func (o *ApprovalStatusDto) SetTimeoutConfigNil(b bool)`

 SetTimeoutConfigNil sets the value for TimeoutConfig to be an explicit nil

### UnsetTimeoutConfig
`func (o *ApprovalStatusDto) UnsetTimeoutConfig()`

UnsetTimeoutConfig ensures that no value is present for TimeoutConfig, not even an explicit nil
### GetApprovalCriteria

`func (o *ApprovalStatusDto) GetApprovalCriteria() ApprovalStatusDtoApprovalCriteria`

GetApprovalCriteria returns the ApprovalCriteria field if non-nil, zero value otherwise.

### GetApprovalCriteriaOk

`func (o *ApprovalStatusDto) GetApprovalCriteriaOk() (*ApprovalStatusDtoApprovalCriteria, bool)`

GetApprovalCriteriaOk returns a tuple with the ApprovalCriteria field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApprovalCriteria

`func (o *ApprovalStatusDto) SetApprovalCriteria(v ApprovalStatusDtoApprovalCriteria)`

SetApprovalCriteria sets ApprovalCriteria field to given value.

### HasApprovalCriteria

`func (o *ApprovalStatusDto) HasApprovalCriteria() bool`

HasApprovalCriteria returns a boolean if a field has been set.

### SetApprovalCriteriaNil

`func (o *ApprovalStatusDto) SetApprovalCriteriaNil(b bool)`

 SetApprovalCriteriaNil sets the value for ApprovalCriteria to be an explicit nil

### UnsetApprovalCriteria
`func (o *ApprovalStatusDto) UnsetApprovalCriteria()`

UnsetApprovalCriteria ensures that no value is present for ApprovalCriteria, not even an explicit nil

