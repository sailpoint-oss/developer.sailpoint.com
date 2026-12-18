# ManualWorkItemDetails

# ManualWorkItemDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Forwarded** | Pointer to **bool** | True if the request for this item was forwarded from one owner to another. | [optional] [default to false]
**OriginalOwner** | Pointer to [**NullableIdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**CurrentOwner** | Pointer to [**NullableIdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**Modified** | Pointer to **NullableTime** | Time at which item was modified. | [optional] 
**Status** | Pointer to **ManualWorkItemState** |  | [optional] 
**ForwardHistory** | Pointer to [**[]ApprovalForwardHistory**](approval-forward-history) | The history of approval forward action. | [optional] 
**CurrentOwners** | Pointer to [**[]ApprovalOwnerGroupReference**](approval-owner-group-reference) | Current owners of the work item, when it is assigned to several owners or owner groups. | [optional] 
**ReviewedBy** | Pointer to [**NullableIdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**ReviewedByIdentities** | Pointer to [**[]ApprovalDecisionReference**](approval-decision-reference) | Identities or groups that reviewed the item, with their decisions. | [optional] 

## Methods

### NewManualWorkItemDetails

`func NewManualWorkItemDetails() *ManualWorkItemDetails`

NewManualWorkItemDetails instantiates a new ManualWorkItemDetails object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewManualWorkItemDetailsWithDefaults

`func NewManualWorkItemDetailsWithDefaults() *ManualWorkItemDetails`

NewManualWorkItemDetailsWithDefaults instantiates a new ManualWorkItemDetails object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetForwarded

`func (o *ManualWorkItemDetails) GetForwarded() bool`

GetForwarded returns the Forwarded field if non-nil, zero value otherwise.

### GetForwardedOk

`func (o *ManualWorkItemDetails) GetForwardedOk() (*bool, bool)`

GetForwardedOk returns a tuple with the Forwarded field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetForwarded

`func (o *ManualWorkItemDetails) SetForwarded(v bool)`

SetForwarded sets Forwarded field to given value.

### HasForwarded

`func (o *ManualWorkItemDetails) HasForwarded() bool`

HasForwarded returns a boolean if a field has been set.

### GetOriginalOwner

`func (o *ManualWorkItemDetails) GetOriginalOwner() IdentityReferenceWithEmail`

GetOriginalOwner returns the OriginalOwner field if non-nil, zero value otherwise.

### GetOriginalOwnerOk

`func (o *ManualWorkItemDetails) GetOriginalOwnerOk() (*IdentityReferenceWithEmail, bool)`

GetOriginalOwnerOk returns a tuple with the OriginalOwner field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOriginalOwner

`func (o *ManualWorkItemDetails) SetOriginalOwner(v IdentityReferenceWithEmail)`

SetOriginalOwner sets OriginalOwner field to given value.

### HasOriginalOwner

`func (o *ManualWorkItemDetails) HasOriginalOwner() bool`

HasOriginalOwner returns a boolean if a field has been set.

### SetOriginalOwnerNil

`func (o *ManualWorkItemDetails) SetOriginalOwnerNil(b bool)`

 SetOriginalOwnerNil sets the value for OriginalOwner to be an explicit nil

### UnsetOriginalOwner
`func (o *ManualWorkItemDetails) UnsetOriginalOwner()`

UnsetOriginalOwner ensures that no value is present for OriginalOwner, not even an explicit nil
### GetCurrentOwner

`func (o *ManualWorkItemDetails) GetCurrentOwner() IdentityReferenceWithEmail`

GetCurrentOwner returns the CurrentOwner field if non-nil, zero value otherwise.

### GetCurrentOwnerOk

`func (o *ManualWorkItemDetails) GetCurrentOwnerOk() (*IdentityReferenceWithEmail, bool)`

GetCurrentOwnerOk returns a tuple with the CurrentOwner field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCurrentOwner

`func (o *ManualWorkItemDetails) SetCurrentOwner(v IdentityReferenceWithEmail)`

SetCurrentOwner sets CurrentOwner field to given value.

### HasCurrentOwner

`func (o *ManualWorkItemDetails) HasCurrentOwner() bool`

HasCurrentOwner returns a boolean if a field has been set.

### SetCurrentOwnerNil

`func (o *ManualWorkItemDetails) SetCurrentOwnerNil(b bool)`

 SetCurrentOwnerNil sets the value for CurrentOwner to be an explicit nil

### UnsetCurrentOwner
`func (o *ManualWorkItemDetails) UnsetCurrentOwner()`

UnsetCurrentOwner ensures that no value is present for CurrentOwner, not even an explicit nil
### GetModified

`func (o *ManualWorkItemDetails) GetModified() SailPointTime`

GetModified returns the Modified field if non-nil, zero value otherwise.

### GetModifiedOk

`func (o *ManualWorkItemDetails) GetModifiedOk() (*SailPointTime, bool)`

GetModifiedOk returns a tuple with the Modified field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetModified

`func (o *ManualWorkItemDetails) SetModified(v SailPointTime)`

SetModified sets Modified field to given value.

### HasModified

`func (o *ManualWorkItemDetails) HasModified() bool`

HasModified returns a boolean if a field has been set.

### SetModifiedNil

`func (o *ManualWorkItemDetails) SetModifiedNil(b bool)`

 SetModifiedNil sets the value for Modified to be an explicit nil

### UnsetModified
`func (o *ManualWorkItemDetails) UnsetModified()`

UnsetModified ensures that no value is present for Modified, not even an explicit nil
### GetStatus

`func (o *ManualWorkItemDetails) GetStatus() ManualWorkItemState`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *ManualWorkItemDetails) GetStatusOk() (*ManualWorkItemState, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *ManualWorkItemDetails) SetStatus(v ManualWorkItemState)`

SetStatus sets Status field to given value.

### HasStatus

`func (o *ManualWorkItemDetails) HasStatus() bool`

HasStatus returns a boolean if a field has been set.

### GetForwardHistory

`func (o *ManualWorkItemDetails) GetForwardHistory() []ApprovalForwardHistory`

GetForwardHistory returns the ForwardHistory field if non-nil, zero value otherwise.

### GetForwardHistoryOk

`func (o *ManualWorkItemDetails) GetForwardHistoryOk() (*[]ApprovalForwardHistory, bool)`

GetForwardHistoryOk returns a tuple with the ForwardHistory field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetForwardHistory

`func (o *ManualWorkItemDetails) SetForwardHistory(v []ApprovalForwardHistory)`

SetForwardHistory sets ForwardHistory field to given value.

### HasForwardHistory

`func (o *ManualWorkItemDetails) HasForwardHistory() bool`

HasForwardHistory returns a boolean if a field has been set.

### SetForwardHistoryNil

`func (o *ManualWorkItemDetails) SetForwardHistoryNil(b bool)`

 SetForwardHistoryNil sets the value for ForwardHistory to be an explicit nil

### UnsetForwardHistory
`func (o *ManualWorkItemDetails) UnsetForwardHistory()`

UnsetForwardHistory ensures that no value is present for ForwardHistory, not even an explicit nil
### GetCurrentOwners

`func (o *ManualWorkItemDetails) GetCurrentOwners() []ApprovalOwnerGroupReference`

GetCurrentOwners returns the CurrentOwners field if non-nil, zero value otherwise.

### GetCurrentOwnersOk

`func (o *ManualWorkItemDetails) GetCurrentOwnersOk() (*[]ApprovalOwnerGroupReference, bool)`

GetCurrentOwnersOk returns a tuple with the CurrentOwners field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCurrentOwners

`func (o *ManualWorkItemDetails) SetCurrentOwners(v []ApprovalOwnerGroupReference)`

SetCurrentOwners sets CurrentOwners field to given value.

### HasCurrentOwners

`func (o *ManualWorkItemDetails) HasCurrentOwners() bool`

HasCurrentOwners returns a boolean if a field has been set.

### SetCurrentOwnersNil

`func (o *ManualWorkItemDetails) SetCurrentOwnersNil(b bool)`

 SetCurrentOwnersNil sets the value for CurrentOwners to be an explicit nil

### UnsetCurrentOwners
`func (o *ManualWorkItemDetails) UnsetCurrentOwners()`

UnsetCurrentOwners ensures that no value is present for CurrentOwners, not even an explicit nil
### GetReviewedBy

`func (o *ManualWorkItemDetails) GetReviewedBy() IdentityReferenceWithEmail`

GetReviewedBy returns the ReviewedBy field if non-nil, zero value otherwise.

### GetReviewedByOk

`func (o *ManualWorkItemDetails) GetReviewedByOk() (*IdentityReferenceWithEmail, bool)`

GetReviewedByOk returns a tuple with the ReviewedBy field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReviewedBy

`func (o *ManualWorkItemDetails) SetReviewedBy(v IdentityReferenceWithEmail)`

SetReviewedBy sets ReviewedBy field to given value.

### HasReviewedBy

`func (o *ManualWorkItemDetails) HasReviewedBy() bool`

HasReviewedBy returns a boolean if a field has been set.

### SetReviewedByNil

`func (o *ManualWorkItemDetails) SetReviewedByNil(b bool)`

 SetReviewedByNil sets the value for ReviewedBy to be an explicit nil

### UnsetReviewedBy
`func (o *ManualWorkItemDetails) UnsetReviewedBy()`

UnsetReviewedBy ensures that no value is present for ReviewedBy, not even an explicit nil
### GetReviewedByIdentities

`func (o *ManualWorkItemDetails) GetReviewedByIdentities() []ApprovalDecisionReference`

GetReviewedByIdentities returns the ReviewedByIdentities field if non-nil, zero value otherwise.

### GetReviewedByIdentitiesOk

`func (o *ManualWorkItemDetails) GetReviewedByIdentitiesOk() (*[]ApprovalDecisionReference, bool)`

GetReviewedByIdentitiesOk returns a tuple with the ReviewedByIdentities field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReviewedByIdentities

`func (o *ManualWorkItemDetails) SetReviewedByIdentities(v []ApprovalDecisionReference)`

SetReviewedByIdentities sets ReviewedByIdentities field to given value.

### HasReviewedByIdentities

`func (o *ManualWorkItemDetails) HasReviewedByIdentities() bool`

HasReviewedByIdentities returns a boolean if a field has been set.

### SetReviewedByIdentitiesNil

`func (o *ManualWorkItemDetails) SetReviewedByIdentitiesNil(b bool)`

 SetReviewedByIdentitiesNil sets the value for ReviewedByIdentities to be an explicit nil

### UnsetReviewedByIdentities
`func (o *ManualWorkItemDetails) UnsetReviewedByIdentities()`

UnsetReviewedByIdentities ensures that no value is present for ReviewedByIdentities, not even an explicit nil

