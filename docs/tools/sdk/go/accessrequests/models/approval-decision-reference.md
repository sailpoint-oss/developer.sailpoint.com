# ApprovalDecisionReference

# ApprovalDecisionReference

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | Pointer to **string** | Type of the reviewer. | [optional] 
**Id** | Pointer to **string** | ID of the reviewer. | [optional] 
**Name** | Pointer to **string** | Display name of the reviewer. | [optional] 
**Decision** | Pointer to **ManualWorkItemState** |  | [optional] 
**Members** | Pointer to [**[]ApprovalDecisionReferenceMembersInner**](approval-decision-reference-members-inner) | Members of the reviewer group that took part in the decision. | [optional] 

## Methods

### NewApprovalDecisionReference

`func NewApprovalDecisionReference() *ApprovalDecisionReference`

NewApprovalDecisionReference instantiates a new ApprovalDecisionReference object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewApprovalDecisionReferenceWithDefaults

`func NewApprovalDecisionReferenceWithDefaults() *ApprovalDecisionReference`

NewApprovalDecisionReferenceWithDefaults instantiates a new ApprovalDecisionReference object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *ApprovalDecisionReference) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *ApprovalDecisionReference) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *ApprovalDecisionReference) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *ApprovalDecisionReference) HasType() bool`

HasType returns a boolean if a field has been set.

### GetId

`func (o *ApprovalDecisionReference) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *ApprovalDecisionReference) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *ApprovalDecisionReference) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *ApprovalDecisionReference) HasId() bool`

HasId returns a boolean if a field has been set.

### GetName

`func (o *ApprovalDecisionReference) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *ApprovalDecisionReference) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *ApprovalDecisionReference) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *ApprovalDecisionReference) HasName() bool`

HasName returns a boolean if a field has been set.

### GetDecision

`func (o *ApprovalDecisionReference) GetDecision() ManualWorkItemState`

GetDecision returns the Decision field if non-nil, zero value otherwise.

### GetDecisionOk

`func (o *ApprovalDecisionReference) GetDecisionOk() (*ManualWorkItemState, bool)`

GetDecisionOk returns a tuple with the Decision field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDecision

`func (o *ApprovalDecisionReference) SetDecision(v ManualWorkItemState)`

SetDecision sets Decision field to given value.

### HasDecision

`func (o *ApprovalDecisionReference) HasDecision() bool`

HasDecision returns a boolean if a field has been set.

### GetMembers

`func (o *ApprovalDecisionReference) GetMembers() []ApprovalDecisionReferenceMembersInner`

GetMembers returns the Members field if non-nil, zero value otherwise.

### GetMembersOk

`func (o *ApprovalDecisionReference) GetMembersOk() (*[]ApprovalDecisionReferenceMembersInner, bool)`

GetMembersOk returns a tuple with the Members field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMembers

`func (o *ApprovalDecisionReference) SetMembers(v []ApprovalDecisionReferenceMembersInner)`

SetMembers sets Members field to given value.

### HasMembers

`func (o *ApprovalDecisionReference) HasMembers() bool`

HasMembers returns a boolean if a field has been set.

### SetMembersNil

`func (o *ApprovalDecisionReference) SetMembersNil(b bool)`

 SetMembersNil sets the value for Members to be an explicit nil

### UnsetMembers
`func (o *ApprovalDecisionReference) UnsetMembers()`

UnsetMembers ensures that no value is present for Members, not even an explicit nil

